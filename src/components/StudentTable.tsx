import { Student } from '../types';
import { Edit2, Trash2, Calendar, Mail, Phone, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { format } from 'date-fns';

interface StudentTableProps {
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: string) => void;
}

export const StudentTable = ({ students, onEdit, onDelete }: StudentTableProps) => {
  if (students.length === 0) {
    return (
      <div className="p-12 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 mb-4 rounded-full bg-slate-100 flex items-center justify-center">
          <BookOpen className="w-8 h-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-bold text-text-main mb-1">No Students Found</h3>
        <p className="text-sm text-text-muted">Begin by adding a new student to the registry.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse bg-white/40">
        <thead>
          <tr>
            <th className="bg-slate-50/50 py-3.5 px-5 text-xs font-semibold text-text-muted uppercase tracking-wider border-b border-input-bg">Name</th>
            <th className="bg-slate-50/50 py-3.5 px-5 text-xs font-semibold text-text-muted uppercase tracking-wider border-b border-input-bg">Contact</th>
            <th className="bg-slate-50/50 py-3.5 px-5 text-xs font-semibold text-text-muted uppercase tracking-wider border-b border-input-bg">Department</th>
            <th className="bg-slate-50/50 py-3.5 px-5 text-xs font-semibold text-text-muted uppercase tracking-wider border-b border-input-bg">Year</th>
            <th className="bg-slate-50/50 py-3.5 px-5 text-xs font-semibold text-text-muted uppercase tracking-wider border-b border-input-bg text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          <AnimatePresence>
            {students.map((student, index) => (
              <motion.tr
                key={student._id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ delay: index * 0.05 }}
                className="hover:bg-slate-50/50 transition-colors"
              >
                <td className="py-3 px-5 border-b border-input-bg">
                  <div className="font-medium text-text-main text-sm">{student.name}</div>
                  <div className="text-xs text-text-muted mt-0.5 flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {student.dob ? format(new Date(student.dob), 'MMM d, yyyy') : 'N/A'}
                  </div>
                </td>
                <td className="py-3 px-5 border-b border-input-bg">
                  <div className="text-xs flex items-center gap-1.5 text-text-table mb-1">
                    <Mail className="w-3.5 h-3.5 opacity-70" />
                    {student.email}
                  </div>
                  <div className="text-xs flex items-center gap-1.5 text-text-table">
                    <Phone className="w-3.5 h-3.5 opacity-70" />
                    {student.phone}
                  </div>
                </td>
                <td className="py-3 px-5 border-b border-input-bg">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-blue-100 text-blue-800 uppercase tracking-wide">
                    {student.department}
                  </span>
                </td>
                <td className="py-3 px-5 border-b border-input-bg text-text-table text-sm">
                  {student.year}
                </td>
                <td className="py-3 px-5 border-b border-input-bg text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(student)}
                      className="w-7 h-7 flex items-center justify-center rounded-md border border-input-border bg-white text-text-muted hover:bg-slate-50 hover:text-text-main transition-colors"
                      title="Edit Student"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('Are you sure you want to remove this student?')) {
                          onDelete(student._id);
                        }
                      }}
                      className="w-7 h-7 flex items-center justify-center rounded-md border border-input-border bg-white text-text-muted hover:bg-red-50 hover:border-red-100 hover:text-red-600 transition-colors"
                      title="Delete Student"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
};
