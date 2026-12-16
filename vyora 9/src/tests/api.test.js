import { describe, it, expect, vi } from "vitest";
import { normOrder, loadCatalog } from "../api.js";
import { products, sellers, stories } from "../data/sample.js";

describe("normOrder", () => {
  const order = { _id: "64f0a1b2c3d4e5f6a7b8c9d0", createdAt: "2026-12-01T10:00:00Z", address: "Pune", status: 1,
    items: [{ product: "p1", store: "sA", name: "Saree", price: 1000, qty: 2 }, { product: "p2", store: "sB", name: "Cup", price: 500, qty: 1 }] };
  it("keeps every item and totals them for buyers", () => {
    const o = normOrder(order);
    expect(o.items).toHaveLength(2); expect(o.total).toBe(2500); expect(o.ref).toBe("VYB8C9D0");
  });
  it("shows a seller only their own items", () => {
    const o = normOrder(order, "sA");
    expect(o.items.map((i) => i.id)).toEqual(["p1"]); expect(o.total).toBe(2000);
  });
});

describe("loadCatalog", () => {
  it("maps API data into the arrays the UI reads", async () => {
    const data = {
      "/products": [{ _id: "p9", name: "Mug", price: 400, mrp: 500, rating: 4.5, reviewCount: 3, store: { _id: "s9", brand: "Clay Co" }, images: ["https://x/y.jpg"], category: "Home Decor", createdAt: "2026-12-01" }],
      "/stores": [{ _id: "s9", brand: "Clay Co", owner: { name: "Asha" }, address: "12 Road, Pune", createdAt: new Date().toISOString() }],
      "/stories": [{ _id: "st9", store: "s9", title: "Hello", text: "t", media: "https://m/1.jpg", type: "image" }],
    };
    global.fetch = vi.fn(async (url) => ({ ok: true, json: async () => data[Object.keys(data).find((k) => url.endsWith(k))] }));
    await loadCatalog();
    expect(products).toHaveLength(1); expect(products[0]).toMatchObject({ id: "p9", sellerId: "s9", reviews: 3, image: "https://x/y.jpg" });
    expect(sellers[0]).toMatchObject({ id: "s9", brand: "Clay Co", owner: "Asha", city: "Pune", products: 1, isNew: true });
    expect(stories[0].id).toBe("st9");
  });
});
