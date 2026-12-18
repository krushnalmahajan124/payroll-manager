import { FileText, CheckCircle2, Clock } from 'lucide-react';

export default function PayrollTab({ salaries, onMarkPaid, onViewSlip }) {
  return (
    <div className="mt-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="p-5 border-b border-slate-100">
        <h3 className="text-base font-semibold text-slate-800">Generated Salary History</h3>
      </div>

      <div className="divide-y divide-slate-100">
        {salaries.length === 0 ? (
          <p className="p-6 text-center text-sm text-slate-400">No salary records yet. Click "Pay" next to an employee.</p>
        ) : (
          salaries.map((sal) => (
            <div key={sal._id} className="p-4 px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80">
              <div>
                <p className="font-semibold text-slate-800 text-sm">{sal.employee?.name}</p>
                <p className="text-xs text-slate-500">
                  Month: {sal.month} • Base: ₹{sal.baseSalary.toLocaleString('en-IN')}
                </p>
              </div>

              <div className="flex items-center gap-3 justify-between sm:justify-end">
                <span className="font-bold text-slate-900 text-sm">
                  Net: ₹{sal.netSalary.toLocaleString('en-IN')}
                </span>
                <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  sal.status === 'Paid' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                }`}>
                  {sal.status === 'Paid' ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                  {sal.status}
                </span>
                {sal.status === 'Pending' && (
                  <button
                    onClick={() => onMarkPaid(sal._id)}
                    className="rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                  >
                    Mark Paid
                  </button>
                )}
                <button
                  onClick={() => onViewSlip(sal)}
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200"
                >
                  <FileText size={14} /> View Slip
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
