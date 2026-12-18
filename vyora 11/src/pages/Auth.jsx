import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useStore } from "../store.jsx";
import { api, setToken, LIVE } from "../api.js";

// Used for /login and /register. Live mode calls the API; demo mode just picks a role.
export default function Auth({ mode }) {
  const reg = mode === "register";
  const { login, notify } = useStore();
  const nav = useNavigate();
  const [role, setRole] = useState("buyer");
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const go = (r) => nav(r === "seller" ? "/seller" : r === "admin" ? "/admin" : "/profile");
  const submit = async (e) => {
    e.preventDefault();
    if (!LIVE) { login({ name: f.name || f.email.split("@")[0], email: f.email, role }); return go(role); }
    try {
      const d = await api(reg ? "/auth/register" : "/auth/login", { method: "POST", body: f });
      setToken(d.token); login(d.user); go(d.user.role);
    } catch (err) { notify(err.message); }
  };
  return (
    <div className="container-x grid place-items-center py-16">
      <form className="w-full max-w-sm space-y-4 rounded-card bg-white p-8 shadow-soft" onSubmit={submit}>
        <h1 className="text-3xl">{reg ? "Create your account" : "Welcome back"}</h1>
        {reg && <input required value={f.name} onChange={set("name")} placeholder="Full name" aria-label="Full name" className="w-full rounded-full bg-ivory px-4 py-2" />}
        <input required type="email" value={f.email} onChange={set("email")} placeholder="Email" aria-label="Email" className="w-full rounded-full bg-ivory px-4 py-2" />
        <input required minLength={8} type="password" value={f.password} onChange={set("password")} placeholder="Password (8+ characters)" aria-label="Password" className="w-full rounded-full bg-ivory px-4 py-2" />
        {!LIVE && <label className="block text-sm">Demo role <select value={role} onChange={(e) => setRole(e.target.value)} className="ml-2 rounded-full bg-ivory px-3 py-1"><option>buyer</option><option>seller</option><option>admin</option></select></label>}
        <button className="btn-primary w-full">{reg ? "Create account" : "Log in"}</button>
        <p className="text-sm">{reg ? <>Already registered? <Link className="text-terracotta" to="/login">Log in</Link></> : <>New here? <Link className="text-terracotta" to="/register">Create an account</Link></>}</p>
        {!LIVE && <p className="text-xs text-charcoal/60">Demo mode: set VITE_API_URL to use real accounts.</p>}
      </form>
    </div>
  );
}
