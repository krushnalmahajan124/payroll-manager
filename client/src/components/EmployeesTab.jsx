import { Search, Pencil, Trash2, Banknote } from 'lucide-react';

export default function EmployeesTab({ employees, search, setSearch, loading, onPay, onEdit, onDelete }) {
  return (
    <div className="mt-6 rounded-2xl bg-white border border-slate-200/80 shadow-xs overflow-hidden">
      <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <h3 className="text-base font-semibold text-slate-800">Employees Directory</h3>
        <div className="relative w-full sm:w-64">
          <Search size={16} className="absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search name or dept..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-1.5 text-sm focus:border-indigo-500 focus:outline-none"
          />
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {loading ? (
          <p className="p-6 text-center text-sm text-slate-400">Loading records...</p>
        ) : employees.length === 0 ? (
          <p className="p-6 text-center text-sm text-slate-400">No employees found. Click "+ Add Employee" to start.</p>
        ) : (
          employees.map((emp) => (
            <div key={emp._id} className="p-4 px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/80 transition">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs">
                  {emp.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="font-semibold text-slate-800 text-sm">{emp.name}</p>
                  <p className="text-xs text-slate-500">{emp.role} • {emp.department} • {emp.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-between sm:justify-end">
                <span className="font-bold text-slate-800 text-sm">
                  ₹{emp.baseSalary.toLocaleString('en-IN')}
                </span>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  emp.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                }`}>
                  {emp.status}
                </span>
                <button
                  onClick={() => onPay(emp)}
                  className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-600 hover:bg-indigo-100"
                >
                  <Banknote size={14} /> Pay
                </button>
                <button
                  onClick={() => onEdit(emp)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <Pencil size={15} />
                </button>
                <button
                  onClick={() => onDelete(emp._id)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
