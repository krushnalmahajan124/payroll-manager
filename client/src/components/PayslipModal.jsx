import { X, Printer, CheckCircle2, Clock } from 'lucide-react';

export default function PayslipModal({ record, onClose }) {
  if (!record) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl border border-slate-100">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
            Official Salary Slip
          </span>
          <button onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <X size={20} />
          </button>
        </div>

        <div id="printable-payslip" className="mt-4 space-y-5 p-2">
          <div className="flex justify-between items-start border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-xl font-bold text-slate-900">Payroll Manager</h2>
              <p className="text-xs text-slate-500">Monthly Employee Compensation Statement</p>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-500 block">Pay Period</span>
              <span className="text-sm font-semibold text-slate-800">{record.month}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm bg-slate-50 p-3.5 rounded-xl">
            <div>
              <p className="text-xs text-slate-500">Employee Name</p>
              <p className="font-semibold text-slate-800">{record.employee?.name}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Department & Role</p>
              <p className="font-medium text-slate-800">
                {record.employee?.department} • {record.employee?.role}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Email</p>
              <p className="text-slate-700">{record.employee?.email}</p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Payment Status</p>
              <span className={`inline-flex items-center gap-1 text-xs font-semibold ${
                record.status === 'Paid' ? 'text-emerald-600' : 'text-amber-600'
              }`}>
                {record.status === 'Paid' ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                {record.status}
              </span>
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600">Base Salary</span>
              <span className="font-medium text-slate-900">₹{record.baseSalary.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600">Bonus / Allowances</span>
              <span className="font-medium text-emerald-600">+ ₹{record.bonus.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1.5 border-b border-slate-100">
              <span className="text-slate-600">Deductions (Tax / Leaves)</span>
              <span className="font-medium text-rose-600">- ₹{record.deductions.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between pt-3 text-base font-bold text-slate-900">
              <span>Net Salary Paid</span>
              <span className="text-indigo-600">₹{record.netSalary.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-2 border-t border-slate-100 pt-4">
          <button
            onClick={onClose}
            className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
          >
            Close
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Printer size={16} />
            Print / Save PDF
          </button>
        </div>
      </div>
    </div>
  );
}
