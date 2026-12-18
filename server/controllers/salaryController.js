import Salary from '../models/Salary.js';
import Employee from '../models/Employee.js';

export const getSalaries = async (req, res) => {
  try {
    const salaries = await Salary.find()
      .populate('employee', 'name email department role')
      .sort({ createdAt: -1 });
    res.status(200).json(salaries);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch salary records', error: error.message });
  }
};

export const generateSalary = async (req, res) => {
  try {
    const { employeeId, month, bonus = 0, deductions = 0 } = req.body;

    if (!employeeId || !month) {
      return res.status(400).json({ message: 'Employee and Month are required' });
    }

    const employee = await Employee.findById(employeeId);
    if (!employee) {
      return res.status(404).json({ message: 'Employee not found' });
    }

    const numBonus = Number(bonus);
    const numDeductions = Number(deductions);

    if (numBonus < 0 || numDeductions < 0) {
      return res.status(400).json({ message: 'Bonus and deductions cannot be negative' });
    }

    const netSalary = employee.baseSalary + numBonus - numDeductions;
    if (netSalary < 0) {
      return res.status(400).json({ message: 'Deductions cannot exceed total pay' });
    }

    const existingRecord = await Salary.findOne({ employee: employeeId, month });
    if (existingRecord) {
      return res.status(400).json({ message: `Salary already generated for ${employee.name} in ${month}` });
    }

    const salary = await Salary.create({
      employee: employeeId,
      month,
      baseSalary: employee.baseSalary,
      bonus: numBonus,
      deductions: numDeductions,
      netSalary,
      status: 'Pending',
    });

    const populated = await salary.populate('employee', 'name email department role');
    res.status(201).json(populated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const markSalaryPaid = async (req, res) => {
  try {
    const salary = await Salary.findById(req.params.id);
    if (!salary) return res.status(404).json({ message: 'Salary record not found' });

    salary.status = 'Paid';
    salary.paidAt = new Date();
    await salary.save();

    const populated = await salary.populate('employee', 'name email department role');
    res.status(200).json(populated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
