import { useState } from 'react';
import { X, Calculator } from 'lucide-react';

export default function SalaryModal({ isOpen, onClose, employee, onGenerate }) {
  const [month, setMonth] = useState('2026-12');
  const [bonus, setBonus] = useState(0);
  const [deductions, setDeductions] = useState(0);

  if (!isOpen || !employee) return null;

  const netPay = Number(employee.baseSalary) + Number(bonus || 0) - Number(deductions || 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate({
      employeeId: employee._id,
      month,
      bonus: Number(bonus || 0),
      deductions: Number(deductions || 0),
    });
    setBonus(0);
    setDeductions(0);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-100">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-800">Generate Monthly Salary</h3>
            <p className="text-xs text-slate-500">{employee.name} • {employee.role}</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div className="rounded-xl bg-slate-50 p-3 flex justify-between items-center border border-slate-200/60">
            <span className="text-sm text-slate-600">Base Monthly Salary</span>
            <span className="text-base font-semibold text-slate-900">
              ₹{employee.baseSalary.toLocaleString('en-IN')}
            </span>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Payroll Month</label>
            <input
              type="month"
              required
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-700">Bonus / Incentives (₹)</label>
              <input
                type="number"
                min="0"
                value={bonus}
                onChange={(e) => setBonus(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700">Deductions / Tax (₹)</label>
              <input
                type="number"
                min="0"
                value={deductions}
                onChange={(e) => setDeductions(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-xl bg-indigo-50/80 border border-indigo-100 p-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-indigo-700">
              <Calculator size={18} />
              <span className="text-sm font-medium">Net Payable Salary</span>
            </div>
            <span className={`text-lg font-bold ${netPay < 0 ? 'text-rose-600' : 'text-indigo-700'}`}>
              ₹{netPay.toLocaleString('en-IN')}
            </span>
          </div>

          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={netPay < 0}
              className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              Generate Record
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
