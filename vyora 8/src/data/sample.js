// Placeholder data. Replace image URLs with Cloudinary assets and
// swap this file for API calls in the backend stage.
const img = (seed, w = 600, h = 700) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

export const categories = [
  "Fashion", "Jewellery", "Home Decor", "Beauty",
  "Accessories", "Art & Crafts", "Electronics", "Stationery",
].map((name) => ({ name, image: img("vyora-cat-" + name, 500, 600) }));

export const sellers = [
  { id: "s1", brand: "Kaarigar Looms", owner: "Meera Joshi", city: "Pune", story: "Handwoven cotton sarees from a three-generation weaving family.", products: 24, avatar: img("meera", 200, 200), cover: img("looms", 600, 400) },
  { id: "s2", brand: "Mitti & Co.", owner: "Arjun Rao", city: "Jaipur", story: "Wheel-thrown stoneware glazed in small batches.", products: 18, avatar: img("arjun", 200, 200), cover: img("mitti", 600, 400) },
  { id: "s3", brand: "Aarna Silver", owner: "Aarna Shah", city: "Kolkata", story: "Oxidised silver jewellery inspired by temple architecture.", products: 41, avatar: img("aarna", 200, 200), cover: img("silver", 600, 400) },
  { id: "s4", brand: "Vana Botanics", owner: "Kabir Nair", city: "Kochi", story: "Cold-pressed skincare made from Kerala herbs.", products: 12, avatar: img("kabir", 200, 200), cover: img("vana", 600, 400), isNew: true },
];

export const products = [
  { id: "p1", name: "Indigo Block-Print Saree", price: 3499, mrp: 4999, rating: 4.8, reviews: 212, sellerId: "s1", image: img("saree") },
  { id: "p2", name: "Stoneware Chai Cup Set of 4", price: 1299, mrp: 1599, rating: 4.7, reviews: 164, sellerId: "s2", image: img("cups") },
  { id: "p3", name: "Temple Jhumka Earrings", price: 1899, mrp: 2499, rating: 4.9, reviews: 98, sellerId: "s3", image: img("jhumka") },
  { id: "p4", name: "Kokum Butter Face Serum", price: 749, mrp: 899, rating: 4.6, reviews: 57, sellerId: "s4", image: img("serum") },
  { id: "p5", name: "Handloom Cotton Dupatta", price: 999, mrp: 1399, rating: 4.5, reviews: 76, sellerId: "s1", image: img("dupatta") },
  { id: "p6", name: "Terracotta Planter Trio", price: 1149, mrp: 1449, rating: 4.7, reviews: 131, sellerId: "s2", image: img("planter") },
  { id: "p7", name: "Silver Oxidised Choker", price: 2299, mrp: 2999, rating: 4.8, reviews: 84, sellerId: "s3", image: img("choker") },
  { id: "p8", name: "Neem & Tulsi Body Oil", price: 599, mrp: 699, rating: 4.4, reviews: 39, sellerId: "s4", image: img("bodyoil") },
];

export const sellerById = (id) => sellers.find((s) => s.id === id);
export const productById = (id) => products.find((p) => p.id === id);
export const inr = (n) => "₹" + n.toLocaleString("en-IN");
export const heroImages = [img("hero1", 500, 650), img("hero2", 400, 400), img("hero3", 400, 500), img("hero4", 450, 450)];

// Stage 2 additions
const cat = { p1: "Fashion", p2: "Home Decor", p3: "Jewellery", p4: "Beauty", p5: "Fashion", p6: "Home Decor", p7: "Jewellery", p8: "Beauty" };
products.forEach((p, i) => { p.category = cat[p.id]; p.added = i; p.desc = `${p.name} by ${sellerById(p.sellerId).brand}. Made in small batches in ${sellerById(p.sellerId).city}, with free shipping across India on orders above ₹999.`; });
export const addresses = [
  { id: "a1", label: "Home", text: "Flat 402, Lotus Heights, Kothrud, Pune 411038" },
  { id: "a2", label: "Work", text: "3rd Floor, Tech Park, Hinjewadi Phase 1, Pune 411057" },
];

// Creator Stories (demo data)
export const stories = [
  { id: "st1", sellerId: "s1", title: "From cotton to saree in six days", text: "Our weavers set the loom at dawn and finish one border at a time. Here's the quiet rhythm behind every piece.", media: img("story-loom", 800, 450), type: "image" },
  { id: "st2", sellerId: "s2", title: "Throwing a cup on the wheel", text: "Each cup is shaped by hand, dried for two days and fired twice, which is why no two are the same.", media: img("story-wheel", 800, 450), type: "image" },
  { id: "st3", sellerId: "s3", title: "Oxidising silver by hand", text: "A look at how we darken the details of our temple-inspired jhumkas.", media: img("story-silver", 800, 450), type: "image" },
];
