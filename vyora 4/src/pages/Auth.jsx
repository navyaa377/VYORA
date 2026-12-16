import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useStore } from "../store.jsx";

// Used for both /login and /register. Demo only: nothing is verified or stored.
export default function Auth({ mode }) {
  const reg = mode === "register";
  const { login } = useStore();
  const nav = useNavigate();
  const [role, setRole] = useState("buyer");
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  return (
    <div className="container-x grid place-items-center py-16">
      <form className="w-full max-w-sm space-y-4 rounded-card bg-white p-8 shadow-soft"
        onSubmit={(e) => { e.preventDefault(); login({ name: f.name || f.email.split("@")[0], email: f.email, role }); nav(role === "seller" ? "/seller" : role === "admin" ? "/admin" : "/profile"); }}>
        <h1 className="text-3xl">{reg ? "Create your account" : "Welcome back"}</h1>
        {reg && <input required value={f.name} onChange={set("name")} placeholder="Full name" aria-label="Full name" className="w-full rounded-full bg-ivory px-4 py-2" />}
        <input required type="email" value={f.email} onChange={set("email")} placeholder="Email" aria-label="Email" className="w-full rounded-full bg-ivory px-4 py-2" />
        <input required minLength={8} type="password" value={f.password} onChange={set("password")} placeholder="Password (8+ characters)" aria-label="Password" className="w-full rounded-full bg-ivory px-4 py-2" />
        <label className="block text-sm">Demo role <select value={role} onChange={(e) => setRole(e.target.value)} className="ml-2 rounded-full bg-ivory px-3 py-1"><option>buyer</option><option>seller</option><option>admin</option></select></label>
        <button className="btn-primary w-full">{reg ? "Create account" : "Log in"}</button>
        <p className="text-sm">{reg ? <>Already registered? <Link className="text-terracotta" to="/login">Log in</Link></> : <>New here? <Link className="text-terracotta" to="/register">Create an account</Link></>}</p>
        <p className="text-xs text-charcoal/60">Demo mode: real authentication (JWT) arrives in the backend stage.</p>
      </form>
    </div>
  );
}
