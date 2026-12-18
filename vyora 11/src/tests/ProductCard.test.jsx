import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ProductCard from "../components/ProductCard.jsx";
import { StoreProvider } from "../store.jsx";
import { products } from "../data/sample.js";

describe("ProductCard", () => {
  const p = { id: "t1", name: "Test Teapot", price: 800, mrp: 1000, rating: 4.6, reviews: 12, sellerId: "s2", image: "x.jpg" };
  const setup = () => render(<StoreProvider><ProductCard p={p} /></StoreProvider>);

  it("shows name, price in INR and the discount", () => {
    setup();
    expect(screen.getByText("Test Teapot")).toBeTruthy();
    expect(screen.getByText("₹800")).toBeTruthy();
    expect(screen.getByText("20% off")).toBeTruthy();
  });
  it("toggles the wishlist heart", () => {
    setup();
    const btn = screen.getByRole("button", { name: /add to wishlist/i });
    expect(btn.getAttribute("aria-pressed")).toBe("false");
    fireEvent.click(btn);
    expect(screen.getByRole("button", { name: /remove from wishlist/i }).getAttribute("aria-pressed")).toBe("true");
  });
});
