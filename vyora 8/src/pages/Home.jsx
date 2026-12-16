import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection.jsx";
import CategoryCard from "../components/CategoryCard.jsx";
import ProductCard from "../components/ProductCard.jsx";
import SellerCard from "../components/SellerCard.jsx";
import Reveal from "../components/Reveal.jsx";
import { categories, products, sellers, productById, stories } from "../data/sample.js";
import StoryCard from "../components/StoryCard.jsx";
import { useStore } from "../store.jsx";

const Section = ({ title, sub, children }) => (
  <Reveal className="container-x py-14">
    <h2 className="text-3xl md:text-4xl">{title}</h2>
    {sub && <p className="mt-2 max-w-lg text-charcoal/70">{sub}</p>}
    <div className="mt-8">{children}</div>
  </Reveal>
);

// Recommendations from what the shopper viewed, saved or carted (kept in this session).
function Picks() {
  const { viewed, wishlist, cart } = useStore();
  const seen = [...viewed, ...wishlist, ...cart.map((i) => i.id)];
  const cats = new Set(seen.map((id) => productById(id)?.category).filter(Boolean));
  const list = (cats.size ? products.filter((p) => cats.has(p.category) && !seen.includes(p.id)) : [...products].sort((a, b) => b.rating - a.rating)).slice(0, 4);
  if (!list.length) return null;
  return (
    <Section title={cats.size ? "Picked for you" : "Top rated right now"} sub={cats.size ? "Based on what you've viewed and saved." : undefined}>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{list.map((p) => <ProductCard key={p.id} p={p} />)}</div>
    </Section>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <Section title="Shop by category">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{categories.map((c) => <CategoryCard key={c.name} {...c} />)}</div>
      </Section>
      <Section title="Trending products" sub="What shoppers across India are saving this week.">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">{products.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </Section>
      <Picks />
      {stories.length > 0 && <Section title="Creator stories" sub="See how your favourite products are made.">
        <div className="grid gap-6 md:grid-cols-3">{stories.slice(0, 3).map((s) => <StoryCard key={s.id} s={s} />)}</div>
        <Link to="/creators" className="btn-ghost mt-6">See all stories</Link>
      </Section>}
      <Section title="Meet the creators" sub="The people and stories behind the products.">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">{sellers.map((s) => <SellerCard key={s.id} s={s} />)}</div>
      </Section>
      <Section title="New Brand Spotlight" sub="Just opened their doors on VYORA.">
        <div className="grid gap-6 md:grid-cols-2">{(sellers.some((s) => s.isNew) ? sellers.filter((s) => s.isNew) : sellers.slice(-2)).map((s) => <SellerCard key={s.id} s={s} />)}</div>
      </Section>
      <Reveal className="container-x py-14">
        <div className="rounded-card bg-sand px-8 py-16 text-center">
          <h2 className="text-3xl md:text-5xl">Your Business Deserves to Be Seen.</h2>
          <Link to="/sell" className="btn-primary mt-8">Become a Seller</Link>
        </div>
      </Reveal>
    </>
  );
}
