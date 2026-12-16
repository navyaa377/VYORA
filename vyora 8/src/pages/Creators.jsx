import { stories, sellers } from "../data/sample.js";
import StoryCard from "../components/StoryCard.jsx";
import SellerCard from "../components/SellerCard.jsx";

export default function Creators() {
  return (
    <div className="container-x py-10">
      <h1 className="text-4xl">Our creators</h1>
      <p className="mt-2 max-w-lg text-charcoal/70">Meet the people behind the brands and see how their products are made.</p>
      <h2 className="mt-10 text-2xl">Creator stories</h2>
      {stories.length ? <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{stories.map((s) => <StoryCard key={s.id} s={s} />)}</div>
        : <p className="mt-3 text-charcoal/60">No stories yet. Sellers can share one from their dashboard.</p>}
      <h2 className="mt-12 text-2xl">The brands</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-4">{sellers.map((s) => <SellerCard key={s.id} s={s} />)}</div>
    </div>
  );
}
