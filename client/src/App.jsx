import { useState, useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';
import { Users, IndianRupee, Clock, Plus, LayoutDashboard, Wallet } from 'lucide-react';
import {
  fetchEmployees, addEmployee, updateEmployee, deleteEmployee,
  fetchSalaries, createSalary, paySalary
} from './services/api';
import EmployeeModal from './components/EmployeeModal';
import SalaryModal from './components/SalaryModal';
import PayslipModal from './components/PayslipModal';
import EmployeesTab from './components/EmployeesTab';
import PayrollTab from './components/PayrollTab';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [employees, setEmployees] = useState([]);
  const [salaries, setSalaries] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [isEmpModalOpen, setIsEmpModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [salaryTargetEmp, setSalaryTargetEmp] = useState(null);
  const [selectedSlip, setSelectedSlip] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [empRes, salRes] = await Promise.all([fetchEmployees(), fetchSalaries()]);
      setEmployees(empRes.data);
      setSalaries(salRes.data);
    } catch {
      toast.error('Failed to connect to backend server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleSaveEmployee = async (formData) => {
    try {
      if (editingEmployee) {
        await updateEmployee(editingEmployee._id, formData);
        toast.success('Employee updated!');
      } else {
        await addEmployee(formData);
        toast.success('New employee added!');
      }
      setIsEmpModalOpen(false);
      setEditingEmployee(null);
      loadData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error saving employee');
    }
  };

  const handleDeleteEmployee = async (id) => {
    if (!window.confirm('Delete this employee and their salary history?')) return;
    try {
      await deleteEmployee(id);
      toast.success('Employee removed');
      loadData();
    } catch {
      toast.error('Failed to delete employee');
    }
  };
  const handleGenerateSalary = async (payload) => {
    try {
      await createSalary(payload);
      toast.success('Salary generated successfully!');
      setSalaryTargetEmp(null);
      loadData();
      setActiveTab('payroll');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error generating salary');
    }
  };

  const handleMarkPaid = async (id) => {
    try {
      await paySalary(id);
      toast.success('Marked as Paid!');
      loadData();
    } catch {
      toast.error('Failed to update status');
    }
  };

  const totalBasePayroll = employees.reduce((sum, e) => sum + e.baseSalary, 0);
  const pendingCount = salaries.filter((s) => s.status === 'Pending').length;
  const filteredEmployees = employees.filter(
    (e) => e.name.toLowerCase().includes(search.toLowerCase()) || e.department.toLowerCase().includes(search.toLowerCase())
  );

  const deptTotals = employees.reduce((acc, emp) => {
    acc[emp.department] = (acc[emp.department] || 0) + emp.baseSalary;
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-800">
      <Toaster position="top-right" />
      <aside className="w-full md:w-64 bg-slate-900 text-white flex flex-col justify-between p-5">
        <div>
          <div className="flex items-center gap-2.5 pb-6 border-b border-slate-800">
            <div className="h-9 w-9 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-lg">P</div>
            <div>
              <h1 className="font-bold text-base tracking-tight">Payroll Manager</h1>
              <p className="text-[11px] text-slate-400">HR Compensation Suite</p>
            </div>
          </div>
          <nav className="mt-6 space-y-1.5">
            {[
              { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
              { id: 'employees', label: 'Employees Directory', icon: Users },
              { id: 'payroll', label: 'Payroll & Slips', icon: Wallet },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                    activeTab === tab.id ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <Icon size={18} /> {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
        <div className="mt-8 rounded-xl bg-slate-800/70 p-3.5 text-xs text-slate-400">
          <p className="font-medium text-slate-200">MERN Stack Assessment</p>
          <p className="mt-1">Built with MongoDB, Express, React & Node.js</p>
        </div>
      </aside>
      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              {activeTab === 'overview' ? 'Executive Overview' : activeTab === 'employees' ? 'Employee Directory' : 'Payroll & Salary Slips'}
            </h2>
            <p className="text-sm text-slate-500">Manage staff salaries, bonuses, deductions, and monthly payouts.</p>
          </div>
          <button
            onClick={() => { setEditingEmployee(null); setIsEmpModalOpen(true); }}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 shadow-sm cursor-pointer"
          >
            <Plus size={18} /> Add Employee
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-6">
          <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Total Employees</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{employees.length}</p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center"><Users size={24} /></div>
          </div>
          <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Monthly Base Payroll</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">₹{totalBasePayroll.toLocaleString('en-IN')}</p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><IndianRupee size={24} /></div>
          </div>
          <div className="rounded-2xl bg-white p-5 border border-slate-200/80 shadow-xs flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Pending Payouts</p>
              <p className="text-2xl font-bold text-amber-600 mt-1">{pendingCount}</p>
            </div>
            <div className="h-12 w-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center"><Clock size={24} /></div>
          </div>
        </div>

        {activeTab === 'overview' && Object.keys(deptTotals).length > 0 && (
          <div className="mt-6 rounded-2xl bg-white p-6 border border-slate-200/80 shadow-xs">
            <h3 className="text-base font-semibold text-slate-800 mb-4">Department Payroll Distribution</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(deptTotals).map(([dept, amount]) => {
                const pct = totalBasePayroll ? Math.round((amount / totalBasePayroll) * 100) : 0;
                return (
                  <div key={dept}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-slate-700">{dept}</span>
                      <span className="text-slate-500">₹{amount.toLocaleString('en-IN')} ({pct}%)</span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-600 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {(activeTab === 'employees' || activeTab === 'overview') && (
          <EmployeesTab
            employees={filteredEmployees}
            search={search}
            setSearch={setSearch}
            loading={loading}
            onPay={(emp) => setSalaryTargetEmp(emp)}
            onEdit={(emp) => { setEditingEmployee(emp); setIsEmpModalOpen(true); }}
            onDelete={handleDeleteEmployee}
          />
        )}

        {(activeTab === 'payroll' || activeTab === 'overview') && (
          <PayrollTab
            salaries={salaries}
            onMarkPaid={handleMarkPaid}
            onViewSlip={(sal) => setSelectedSlip(sal)}
          />
        )}
      </main>

      <EmployeeModal isOpen={isEmpModalOpen} onClose={() => { setIsEmpModalOpen(false); setEditingEmployee(null); }} onSave={handleSaveEmployee} initialData={editingEmployee} />
      <SalaryModal isOpen={Boolean(salaryTargetEmp)} onClose={() => setSalaryTargetEmp(null)} employee={salaryTargetEmp} onGenerate={handleGenerateSalary} />
      <PayslipModal record={selectedSlip} onClose={() => setSelectedSlip(null)} />
    </div>
  );
}
