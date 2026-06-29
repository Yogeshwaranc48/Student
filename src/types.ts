export interface Student {
  _id: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  year: string;
  gender: 'Male' | 'Female' | 'Other';
  dob: string; // ISO date string
  createdAt: string;
  updatedAt: string;
}

export type StudentInput = Omit<Student, '_id' | 'createdAt' | 'updatedAt'>;
