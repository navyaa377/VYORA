import { Link } from "react-router-dom";
import { useStore } from "../store.jsx";
// Client-side guard for the demo. Real role-based access must be enforced by the API (Stage 4).
export default function RequireRole({ role, children }) {
  const { user } = useStore();
  if (user?.role === role) return children;
  return <div className="container-x py-32 text-center"><h1 className="text-3xl">This area is for {role}s</h1>
    <p className="mt-2 text-charcoal/60">Log in with the {role} demo role to continue.</p><Link to="/login" className="btn-primary mt-6">Log in</Link></div>;
}
