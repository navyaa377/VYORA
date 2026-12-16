import { Link } from "react-router-dom";
import { useStore } from "../store.jsx";
import { sellers } from "../data/sample.js";
import SellerCard from "../components/SellerCard.jsx";

export default function Profile() {
  const { user, logout, following, addresses } = useStore();
  if (!user) return <div className="container-x py-32 text-center"><h1 className="text-3xl">Log in to see your profile</h1><Link to="/login" className="btn-primary mt-6">Log in</Link></div>;
  return (
    <div className="container-x py-10"><h1 className="text-4xl">{user.name}</h1><p className="text-charcoal/60">{user.email}</p>
      <button className="btn-ghost mt-4" onClick={logout}>Log out</button>
      <h2 className="mt-10 text-2xl">Saved addresses</h2>
      <ul className="mt-3 space-y-2 text-sm">{addresses.map((a) => <li key={a.id}><b>{a.label}:</b> {a.text}</li>)}</ul>
      <h2 className="mt-10 text-2xl">Followed stores</h2>
      {following.length ? <div className="mt-4 grid gap-6 md:grid-cols-2 xl:grid-cols-4">{sellers.filter((s) => following.includes(s.id)).map((s) => <SellerCard key={s.id} s={s} />)}</div>
        : <p className="mt-2 text-charcoal/60">You aren't following any stores yet.</p>}
    </div>
  );
}
