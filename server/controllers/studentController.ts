import { Request, Response } from 'express';
import mongoose from 'mongoose';
import Student from '../models/Student.js';

// Helper to check DB connection
const checkDB = (res: Response) => {
  if (mongoose.connection.readyState !== 1) {
    res.status(503).json({ message: 'Database is not connected. Please check MONGODB_URI.' });
    return false;
  }
  return true;
};

// @desc    Get all students
// @route   GET /api/students
// @access  Public
export const getStudents = async (req: Request, res: Response) => {
  if (!checkDB(res)) return;
  
  try {
    const students = await Student.find({}).sort({ createdAt: -1 });
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: (error as Error).message });
  }
};

// @desc    Get single student
// @route   GET /api/students/:id
// @access  Public
export const getStudentById = async (req: Request, res: Response) => {
  if (!checkDB(res)) return;

  try {
    const student = await Student.findById(req.params.id);
    if (student) {
      res.json(student);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: (error as Error).message });
  }
};

// @desc    Create a student
// @route   POST /api/students
// @access  Public
export const createStudent = async (req: Request, res: Response) => {
  if (!checkDB(res)) return;

  try {
    const { name, email, phone, department, year, gender, dob } = req.body;

    const studentExists = await Student.findOne({ email });
    if (studentExists) {
      res.status(400).json({ message: 'Student with this email already exists' });
      return;
    }

    const student = await Student.create({
      name,
      email,
      phone,
      department,
      year,
      gender,
      dob,
    });

    res.status(201).json(student);
  } catch (error: any) {
    let message = 'Invalid student data';
    if (error.name === 'ValidationError') {
      message = Object.values(error.errors).map((err: any) => err.message).join(', ');
    }
    res.status(400).json({ message, error: error.message });
  }
};

// @desc    Update student
// @route   PUT /api/students/:id
// @access  Public
export const updateStudent = async (req: Request, res: Response) => {
  if (!checkDB(res)) return;

  try {
    const student = await Student.findById(req.params.id);

    if (student) {
      student.name = req.body.name || student.name;
      student.email = req.body.email || student.email;
      student.phone = req.body.phone || student.phone;
      student.department = req.body.department || student.department;
      student.year = req.body.year || student.year;
      student.gender = req.body.gender || student.gender;
      student.dob = req.body.dob || student.dob;

      const updatedStudent = await student.save();
      res.json(updatedStudent);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error: any) {
    let message = 'Error updating student';
    if (error.name === 'ValidationError') {
      message = Object.values(error.errors).map((err: any) => err.message).join(', ');
    }
    res.status(400).json({ message, error: error.message });
  }
};

// @desc    Delete student
// @route   DELETE /api/students/:id
// @access  Public
export const deleteStudent = async (req: Request, res: Response) => {
  if (!checkDB(res)) return;

  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (student) {
      res.json({ message: 'Student removed successfully' });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Error deleting student', error: (error as Error).message });
  }
};
