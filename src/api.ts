import { Student, StudentInput } from './types';

const API_URL = '/api/students';

export const fetchStudents = async (): Promise<Student[]> => {
  const res = await fetch(API_URL);
  if (!res.ok) {
    const contentType = res.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const error = await res.json();
      throw new Error(error.message || 'Failed to fetch students');
    }
    const text = await res.text();
    console.error('API Error Response (fetchStudents):', text);
    throw new Error(`Server returned ${res.status} ${res.statusText}. Please check the console.`);
  }
  return res.json();
};

export const createStudent = async (student: StudentInput): Promise<Student> => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student),
  });
  if (!res.ok) {
    const contentType = res.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const error = await res.json();
      throw new Error(error.message || 'Failed to create student');
    }
    const text = await res.text();
    console.error('API Error Response (createStudent):', text);
    throw new Error(`Server returned ${res.status} ${res.statusText}. Please check the console.`);
  }
  return res.json();
};

export const updateStudent = async (id: string, student: StudentInput): Promise<Student> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student),
  });
  if (!res.ok) {
    const contentType = res.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const error = await res.json();
      throw new Error(error.message || 'Failed to update student');
    }
    const text = await res.text();
    console.error('API Error Response (updateStudent):', text);
    throw new Error(`Server returned ${res.status} ${res.statusText}. Please check the console.`);
  }
  return res.json();
};

export const deleteStudent = async (id: string): Promise<void> => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) {
    const contentType = res.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      const error = await res.json();
      throw new Error(error.message || 'Failed to delete student');
    }
    const text = await res.text();
    console.error('API Error Response (deleteStudent):', text);
    throw new Error(`Server returned ${res.status} ${res.statusText}. Please check the console.`);
  }
};
