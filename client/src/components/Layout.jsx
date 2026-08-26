import { Link, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, Users, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const links = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard },
    { to: "/employees", label: "Employees", icon: Users }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <button className="fixed left-4 top-4 z-50 rounded-lg bg-slate-900 p-2 text-white md:hidden" onClick={() => setOpen(!open)}>
        {open ? <X size={20}/> : <Menu size={20}/>}
      </button>

      {open && <div className="fixed inset-0 z-30 bg-black/40 md:hidden" onClick={() => setOpen(false)} />}

      <aside className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-slate-900 p-5 text-white transition-transform md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-10 px-2 text-xl font-bold">EmployeeHub</div>
        <nav className="space-y-2">
          {links.map(({to, label, icon: Icon}) => (
            <Link key={to} to={to} onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-3 py-3 ${location.pathname === to ? "bg-white/15" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}>
              <Icon size={19}/>{label}
            </Link>
          ))}
        </nav>
        <button onClick={logout} className="absolute bottom-6 left-5 right-5 flex items-center gap-3 rounded-lg px-3 py-3 text-slate-300 hover:bg-white/10 hover:text-white">
          <LogOut size={19}/> Logout
        </button>
      </aside>

      <main className="md:ml-64">{children}</main>
    </div>
  );
}