import { useEffect, useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Users, Building2, Search, ArrowUpDown } from 'lucide-react';
import { Student, StudentInput } from './types';
import { fetchStudents, createStudent, updateStudent, deleteStudent } from './api';
import { StatCard } from './components/StatCard';
import { StudentForm } from './components/StudentForm';
import { StudentTable } from './components/StudentTable';
import { Toast, ToastType } from './components/Toast';

export default function App() {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  
  const [toast, setToast] = useState<{ message: string; type: ToastType; isVisible: boolean }>({
    message: '',
    type: 'success',
    isVisible: false,
  });

  const showToast = (message: string, type: ToastType = 'success') => {
    setToast({ message, type, isVisible: true });
    setTimeout(() => setToast(prev => ({ ...prev, isVisible: false })), 4000);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    try {
      setLoading(true);
      const data = await fetchStudents();
      setStudents(data);
    } catch (error) {
      showToast((error as Error).message, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async (data: StudentInput) => {
    try {
      if (editingStudent) {
        const updated = await updateStudent(editingStudent._id, data);
        setStudents(students.map(s => s._id === updated._id ? updated : s));
        showToast('Student updated successfully');
        setEditingStudent(null);
      } else {
        const newStudent = await createStudent(data);
        setStudents([newStudent, ...students]);
        showToast('Student added successfully');
      }
    } catch (error) {
      showToast((error as Error).message, 'error');
      throw error;
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteStudent(id);
      setStudents(students.filter(s => s._id !== id));
      showToast('Student removed successfully');
    } catch (error) {
      showToast((error as Error).message, 'error');
    }
  };

  // Derived state
  const totalStudents = students.length;
  const totalDepartments = new Set(students.map(s => s.department)).size;
  const maleStudents = students.filter(s => s.gender === 'Male').length;
  const femaleStudents = students.filter(s => s.gender === 'Female').length;

  const filteredAndSortedStudents = useMemo(() => {
    let result = students.filter(s => {
      const query = search.toLowerCase();
      return (
        s.name.toLowerCase().includes(query) ||
        s.department.toLowerCase().includes(query) ||
        s.email.toLowerCase().includes(query)
      );
    });

    result.sort((a, b) => {
      const res = a.name.localeCompare(b.name);
      return sortOrder === 'asc' ? res : -res;
    });

    return result;
  }, [students, search, sortOrder]);

  return (
    <div className="min-h-screen p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center"
        >
          <h1 className="text-2xl font-bold text-text-main">
            Student Overview
          </h1>
          {/* We keep the form visible so no need for an Add button here, but could have one if we used modals. We'll leave it simple. */}
        </motion.header>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <StatCard title="Total Students" value={totalStudents} icon={Users} delay={0.1} />
          <StatCard title="Departments" value={totalDepartments} icon={Building2} delay={0.2} />
          <StatCard title="Male Students" value={maleStudents} icon={Users} delay={0.3} />
          <StatCard title="Female Students" value={femaleStudents} icon={Users} delay={0.4} />
        </div>

        {/* Main Content Area */}
        <div className="grid lg:grid-cols-12 gap-6">
          {/* Form */}
          <div className="lg:col-span-4">
            <StudentForm
              initialData={editingStudent}
              onSubmit={handleFormSubmit}
              onCancel={() => setEditingStudent(null)}
            />
          </div>

          {/* Table Area wrapped in Dashboard Card */}
          <div className="lg:col-span-8">
            <div className="dashboard-card flex flex-col h-full overflow-hidden">
              {/* Toolbar Header */}
              <div className="p-5 border-b border-black/5 flex flex-col sm:flex-row gap-4 justify-between items-center bg-white/40">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
                  <input
                    type="text"
                    placeholder="Search by name, email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full sm:w-[300px] pl-9 pr-4 py-2 rounded-lg bg-input-bg border border-input-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')}
                    className="btn-outline flex items-center gap-2"
                  >
                    <ArrowUpDown className="w-4 h-4" />
                    Sort {sortOrder === 'asc' ? 'A-Z' : 'Z-A'}
                  </button>
                </div>
              </div>

              {loading ? (
                <div className="flex-1 min-h-[300px] flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              ) : (
                <div className="flex-1 overflow-auto">
                  <StudentTable
                    students={filteredAndSortedStudents}
                    onEdit={setEditingStudent}
                    onDelete={handleDelete}
                  />
                </div>
              )}
              
              {/* Fake Pagination Footer */}
              {!loading && students.length > 0 && (
                <div className="p-4 border-t border-black/5 bg-white/40 flex justify-between items-center text-sm text-text-muted">
                  <div>Showing 1 to {filteredAndSortedStudents.length} of {totalStudents} entries</div>
                  <div className="flex gap-1">
                    <button className="w-7 h-7 flex items-center justify-center rounded border border-input-border bg-white text-text-muted hover:bg-slate-50">&laquo;</button>
                    <button className="w-7 h-7 flex items-center justify-center rounded bg-primary text-white">1</button>
                    <button className="w-7 h-7 flex items-center justify-center rounded border border-input-border bg-white text-text-muted hover:bg-slate-50">2</button>
                    <button className="w-7 h-7 flex items-center justify-center rounded border border-input-border bg-white text-text-muted hover:bg-slate-50">&raquo;</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
      />
    </div>
  );
}
