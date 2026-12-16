import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { heroImages } from "../data/sample.js";

// One orchestrated moment: staggered entrance, then gentle floating collage.
const float = (d) => ({ y: [0, -10, 0], transition: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: d } });
const tiles = [
  "col-span-3 row-span-4 rotate-[-2deg]",
  "col-span-3 row-span-2 mt-6 rotate-[2deg]",
  "col-span-3 row-span-3 rotate-[1deg]",
  "col-span-3 row-span-3 -mt-4 rotate-[-1.5deg]",
];

export default function HeroSection() {
  return (
    <section className="container-x grid items-center gap-12 pb-20 pt-10 lg:grid-cols-2 lg:pt-16">
      <motion.div initial="hide" animate="show" transition={{ staggerChildren: 0.12 }}>
        {[
          <h1 key="h" className="text-5xl font-semibold leading-[1.05] md:text-7xl">Find Your Next Favourite Thing.</h1>,
          <p key="p" className="mt-6 max-w-md text-lg text-charcoal/75">Discover independent brands, thoughtful creations and products worth talking about.</p>,
          <div key="b" className="mt-8 flex flex-wrap gap-3">
            <Link to="/explore" className="btn-primary">Explore Products</Link>
            <Link to="/sell" className="btn-ghost">Start Selling</Link>
          </div>,
        ].map((el, i) => (
          <motion.div key={i} variants={{ hide: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }}>{el}</motion.div>
        ))}
      </motion.div>

      <div className="grid auto-rows-[56px] grid-cols-6 gap-4" aria-label="Collage of fashion, jewellery, skincare, pottery and handmade accessories">
        {heroImages.map((src, i) => (
          <motion.div key={src} className={`overflow-hidden rounded-card shadow-lift ${tiles[i]}`}
            initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1, ...float(i * 0.6) }}
            transition={{ delay: 0.3 + i * 0.12, duration: 0.7 }}>
            <img src={src} alt="" loading={i ? "lazy" : "eager"} className="h-full w-full object-cover" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
