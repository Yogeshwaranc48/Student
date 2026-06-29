import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { StudentInput, Student } from '../types';

interface StudentFormProps {
  initialData?: Student | null;
  onSubmit: (data: StudentInput) => Promise<void>;
  onCancel: () => void;
}

export const StudentForm = ({ initialData, onSubmit, onCancel }: StudentFormProps) => {
  const [formData, setFormData] = useState<StudentInput>({
    name: '',
    email: '',
    phone: '',
    department: '',
    year: '',
    gender: 'Male',
    dob: '',
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        email: initialData.email,
        phone: initialData.phone,
        department: initialData.department,
        year: initialData.year,
        gender: initialData.gender,
        dob: initialData.dob.split('T')[0], // format for date input
      });
    }
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      if (!initialData) {
        // Reset if adding new
        setFormData({
          name: '',
          email: '',
          phone: '',
          department: '',
          year: '',
          gender: 'Male',
          dob: '',
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <motion.form
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="dashboard-card p-6 space-y-6"
      onSubmit={handleSubmit}
    >
      <h2 className="text-xl font-bold text-text-main">
        {initialData ? 'Edit Student' : 'Add New Student'}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-text-main">Full Name</label>
          <input
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg bg-input-bg border border-input-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            placeholder="John Doe"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-text-main">Email</label>
          <input
            required
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg bg-input-bg border border-input-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            placeholder="john@example.com"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-text-main">Phone</label>
          <input
            required
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg bg-input-bg border border-input-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            placeholder="+1 234 567 890"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-text-main">Department</label>
          <input
            required
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg bg-input-bg border border-input-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            placeholder="Computer Science"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-text-main">Year</label>
          <select
            required
            name="year"
            value={formData.year}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg bg-input-bg border border-input-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none"
          >
            <option value="" disabled>Select Year</option>
            <option value="1st Year">1st Year</option>
            <option value="2nd Year">2nd Year</option>
            <option value="3rd Year">3rd Year</option>
            <option value="4th Year">4th Year</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label className="text-sm font-semibold text-text-main">Gender</label>
          <select
            required
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg bg-input-bg border border-input-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all appearance-none"
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="space-y-1.5 md:col-span-2">
          <label className="text-sm font-semibold text-text-main">Date of Birth</label>
          <input
            required
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="w-full px-4 py-2.5 rounded-lg bg-input-bg border border-input-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4">
        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="btn-outline"
          >
            Cancel
          </button>
        )}
        <button
          type="button"
          onClick={() => setFormData({ name: '', email: '', phone: '', department: '', year: '', gender: 'Male', dob: '' })}
          className="btn-outline"
        >
          Reset
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary"
        >
          {isSubmitting ? 'Saving...' : initialData ? 'Update Student' : 'Add Student'}
        </button>
      </div>
    </motion.form>
  );
};
