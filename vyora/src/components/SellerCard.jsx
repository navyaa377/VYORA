import { Link } from "react-router-dom";
import { useStore } from "../store.jsx";

export default function SellerCard({ s }) {
  const { following, toggleFollow } = useStore();
  const on = following.includes(s.id);
  return (
    <article className="overflow-hidden rounded-card bg-white shadow-soft">
      <img src={s.cover} alt="" loading="lazy" className="h-36 w-full object-cover" />
      <div className="p-5">
        <div className="-mt-12 mb-3 flex items-end gap-3">
          <img src={s.avatar} alt={s.owner} className="h-16 w-16 rounded-full border-4 border-white object-cover" />
          {s.isNew && <span className="mb-1 rounded-full bg-sand px-2 py-0.5 text-xs">New on VYORA</span>}
        </div>
        <h3 className="text-xl">{s.brand}</h3>
        <p className="text-xs text-charcoal/60">{s.owner}, {s.city} · {s.products} products</p>
        <p className="mt-3 text-sm text-charcoal/80">{s.story}</p>
        <div className="mt-4 flex gap-2">
          <button onClick={() => toggleFollow(s.id)} aria-pressed={on} className={on ? "btn-primary !py-2" : "btn-ghost !py-2"}>{on ? "Following" : "Follow"}</button>
          <Link to={`/store/${s.id}`} className="btn-ghost !py-2">Visit Store</Link>
        </div>
      </div>
    </article>
  );
}
