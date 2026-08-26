import { useEffect, useState } from "react";
import { Users, UserCheck, UserX, Building2 } from "lucide-react";
import api from "../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => { api.get("/employees/stats").then(r => setStats(r.data)); }, []);

  const cards = stats ? [
    ["Total Employees", stats.total, Users],
    ["Active", stats.active, UserCheck],
    ["Inactive", stats.inactive, UserX],
    ["Departments", stats.departments.length, Building2]
  ] : [];

  return (
    <div className="p-6 md:p-8">
      <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
      <p className="mt-1 text-slate-500">Overview of your workforce.</p>
      {!stats ? <div className="mt-8 text-slate-500">Loading...</div> : <>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(([label, value, Icon]) => (
            <div key={label} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-center justify-between">
                <div><p className="text-sm text-slate-500">{label}</p><p className="mt-2 text-3xl font-bold">{value}</p></div>
                <div className="rounded-xl bg-slate-100 p-3"><Icon size={24}/></div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <h2 className="text-xl font-semibold">Employees by department</h2>
          <div className="mt-5 space-y-4">
            {stats.departments.map(d => <div key={d._id} className="flex items-center justify-between border-b pb-3">
              <span>{d._id}</span><span className="font-semibold">{d.count}</span>
            </div>)}
            {!stats.departments.length && <p className="text-slate-500">No employees yet.</p>}
          </div>
        </div>
      </>}
    </div>
  );
}