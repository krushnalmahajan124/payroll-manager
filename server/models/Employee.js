import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Employee name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      enum: ['Engineering', 'HR', 'Sales', 'Marketing', 'Finance', 'Operations'],
    },
    role: {
      type: String,
      required: [true, 'Job role is required'],
      trim: true,
    },
    baseSalary: {
      type: Number,
      required: [true, 'Base salary is required'],
      min: [1, 'Base salary must be greater than 0'],
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
    },
  },
  { timestamps: true }
);

export default mongoose.model('Employee', employeeSchema);
