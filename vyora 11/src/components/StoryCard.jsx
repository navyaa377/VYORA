import { Link } from "react-router-dom";
import { sellerById } from "../data/sample.js";

export default function StoryCard({ s }) {
  const brand = sellerById(s.sellerId);
  return (
    <article className="overflow-hidden rounded-card bg-white shadow-soft">
      {s.type === "video"
        ? <video src={s.media} controls preload="metadata" className="aspect-video w-full bg-charcoal object-cover" />
        : <img src={s.media} alt="" loading="lazy" className="aspect-video w-full object-cover" />}
      <div className="p-5">
        <h3 className="text-xl">{s.title}</h3>
        <p className="mt-2 text-sm text-charcoal/80">{s.text}</p>
        {brand && <Link to={`/store/${brand.id}`} className="mt-3 inline-block text-sm text-terracotta">{brand.brand}</Link>}
      </div>
    </article>
  );
}
