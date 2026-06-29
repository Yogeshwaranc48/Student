import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a name'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Please add an email'],
      unique: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        'Please add a valid email',
      ],
    },
    phone: {
      type: String,
      required: [true, 'Please add a phone number'],
    },
    department: {
      type: String,
      required: [true, 'Please add a department'],
    },
    year: {
      type: String,
      required: [true, 'Please add a year'],
    },
    gender: {
      type: String,
      required: [true, 'Please add a gender'],
      enum: ['Male', 'Female', 'Other'],
    },
    dob: {
      type: Date,
      required: [true, 'Please add a date of birth'],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.models.Student || mongoose.model('Student', studentSchema);
