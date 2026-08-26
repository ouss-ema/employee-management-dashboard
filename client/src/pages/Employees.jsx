import { useEffect, useState } from "react";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import api from "../services/api";

const empty = { firstName:"", lastName:"", email:"", phone:"", department:"", position:"", status:"Active", hireDate:new Date().toISOString().slice(0,10) };

export default function Employees() {
  const [data, setData] = useState({ employees:[], page:1, pages:1, total:0 });
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");

  async function load(page=1) {
    const r = await api.get(`/employees?page=${page}&limit=8&search=${encodeURIComponent(search)}`);
    setData(r.data);
  }
  useEffect(() => { load(1); }, [search]);

  function openNew() { setEditing(null); setForm(empty); setError(""); setShow(true); }
  function openEdit(e) {
    setEditing(e._id);
    setForm({...e, hireDate: e.hireDate ? e.hireDate.slice(0,10) : ""});
    setError(""); setShow(true);
  }

  async function save(e) {
    e.preventDefault(); setError("");
    try {
      if (editing) await api.put(`/employees/${editing}`, form);
      else await api.post("/employees", form);
      setShow(false); load(data.page);
    } catch (err) { setError(err.response?.data?.message || "Could not save employee"); }
  }

  async function remove(id) {
    if (!confirm("Delete this employee?")) return;
    await api.delete(`/employees/${id}`);
    load(data.page);
  }

  return (
    <div className="p-6 md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div><h1 className="text-3xl font-bold">Employees</h1><p className="mt-1 text-slate-500">{data.total} employee(s)</p></div>
        <button onClick={openNew} className="flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 font-semibold text-white"><Plus size={18}/> Add Employee</button>
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-sm ring-1 ring-slate-200">
        <Search size={19} className="text-slate-400"/>
        <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, email, department..." className="w-full bg-transparent outline-none"/>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-slate-200">
        <table className="w-full min-w-[850px] text-left">
          <thead className="bg-slate-50 text-sm text-slate-500"><tr>
            <th className="p-4">Employee</th><th className="p-4">Department</th><th className="p-4">Position</th><th className="p-4">Status</th><th className="p-4">Actions</th>
          </tr></thead>
          <tbody>
            {data.employees.map(e => <tr key={e._id} className="border-t">
              <td className="p-4"><div className="font-semibold">{e.firstName} {e.lastName}</div><div className="text-sm text-slate-500">{e.email}</div></td>
              <td className="p-4">{e.department}</td><td className="p-4">{e.position}</td>
              <td className="p-4"><span className={`rounded-full px-3 py-1 text-xs font-semibold ${e.status==="Active" ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-600"}`}>{e.status}</span></td>
              <td className="p-4"><div className="flex gap-2"><button onClick={()=>openEdit(e)} className="rounded-lg p-2 hover:bg-slate-100"><Pencil size={17}/></button><button onClick={()=>remove(e._id)} className="rounded-lg p-2 text-red-600 hover:bg-red-50"><Trash2 size={17}/></button></div></td>
            </tr>)}
          </tbody>
        </table>
        {!data.employees.length && <div className="p-10 text-center text-slate-500">No employees found.</div>}
      </div>

      <div className="mt-5 flex items-center justify-between">
        <button disabled={data.page<=1} onClick={()=>load(data.page-1)} className="rounded-lg border bg-white px-4 py-2 disabled:opacity-40">Previous</button>
        <span className="text-sm text-slate-500">Page {data.page} of {Math.max(data.pages,1)}</span>
        <button disabled={data.page>=data.pages} onClick={()=>load(data.page+1)} className="rounded-lg border bg-white px-4 py-2 disabled:opacity-40">Next</button>
      </div>

      {show && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <form onSubmit={save} className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6">
          <h2 className="text-2xl font-bold">{editing ? "Edit Employee" : "Add Employee"}</h2>
          {error && <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>}
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              ["firstName","First name"],["lastName","Last name"],["email","Email"],["phone","Phone"],
              ["department","Department"],["position","Position"],["hireDate","Hire date"]
            ].map(([key,label]) => <label key={key} className="text-sm font-medium">{label}
              <input required={["firstName","lastName","email","department","position"].includes(key)} type={key==="email"?"email":key==="hireDate"?"date":"text"} value={form[key]||""} onChange={e=>setForm({...form,[key]:e.target.value})} className="mt-2 w-full rounded-lg border p-3 font-normal"/>
            </label>)}
            <label className="text-sm font-medium">Status
              <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})} className="mt-2 w-full rounded-lg border p-3 font-normal">
                <option>Active</option><option>Inactive</option>
              </select>
            </label>
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <button type="button" onClick={()=>setShow(false)} className="rounded-lg border px-4 py-2">Cancel</button>
            <button className="rounded-lg bg-slate-900 px-5 py-2 font-semibold text-white">Save</button>
          </div>
        </form>
      </div>}
    </div>
  );
}