import Employee from '../models/Employee.js';
import Salary from '../models/Salary.js';

export const getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.status(200).json(employees);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch employees', error: error.message });
  }
};

export const createEmployee = async (req, res) => {
  try {
    const { name, email, department, role, baseSalary, status } = req.body;

    if (!name || !email || !department || !role || !baseSalary) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existing = await Employee.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: 'Employee with this email already exists' });
    }

    const employee = await Employee.create({
      name,
      email,
      department,
      role,
      baseSalary: Number(baseSalary),
      status: status || 'Active',
    });

    res.status(201).json(employee);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: 'Employee not found' });
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) return res.status(404).json({ message: 'Employee not found' });

    await Salary.deleteMany({ employee: req.params.id });
    await employee.deleteOne();

    res.status(200).json({ message: 'Employee and associated payroll records deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
