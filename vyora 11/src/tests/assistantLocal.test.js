import { describe, it, expect } from "vitest";
import { localReply } from "../assistantLocal.js";

describe("localReply (formal tone)", () => {
  it("asks a logged-out person to log in before showing orders", () => {
    expect(localReply("track my order").reply).toMatch(/log in/i);
  });
  it("reports the latest order status to a logged-in person", () => {
    const r = localReply("where is my order", { user: { name: "A" }, orders: [{ ref: "VY1234", status: 2 }] });
    expect(r.reply).toContain("VY1234"); expect(r.reply).toContain("Shipped");
  });
  it("finds products within a budget", () => {
    const r = localReply("jewellery under 2000");
    expect(r.ids.length).toBeGreaterThan(0);
  });
  it("never uses exclamation marks or contractions", () => {
    for (const q of ["hello", "thanks", "payment refund", "become a seller", "contact support", "zzzz qqqq", "track my order"]) {
      const { reply } = localReply(q);
      expect(reply).not.toMatch(/!|\b(can't|don't|won't|I'm|it's|we're|you're|isn't)\b/i);
    }
  });
});
