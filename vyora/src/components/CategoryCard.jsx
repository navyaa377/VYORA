import { Link } from "react-router-dom";
export default function CategoryCard({ name, image }) {
  return (
    <Link to={`/categories/${encodeURIComponent(name)}`} className="group relative block aspect-[4/5] overflow-hidden rounded-card shadow-soft">
      <img src={image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 to-transparent" />
      <span className="absolute bottom-4 left-4 font-display text-xl text-white">{name}</span>
    </Link>
  );
}
