import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("admin@example.com");
  const [password, setPassword] = useState("Admin123!");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e) {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally { setLoading(false); }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-slate-900">EmployeeHub</h1>
        <p className="mt-2 text-slate-500">Sign in to manage your employees.</p>
        {error && <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</div>}
        <label className="mt-6 block text-sm font-medium">Email</label>
        <input value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-lg border p-3" type="email" required />
        <label className="mt-4 block text-sm font-medium">Password</label>
        <input value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-lg border p-3" type="password" required />
        <button disabled={loading} className="mt-6 w-full rounded-lg bg-slate-900 p-3 font-semibold text-white hover:bg-slate-800 disabled:opacity-50">
          {loading ? "Signing in..." : "Sign in"}
        </button>
        <p className="mt-5 text-center text-xs text-slate-400">Demo: admin@example.com / Admin123!</p>
      </form>
    </div>
  );
}