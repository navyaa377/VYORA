import { products, categories } from "./data/sample.js";

export const START = ["Help me choose a gift", "Track my order", "How do I become a seller?"];
const STEPS = ["Placed", "Packed", "Shipped", "Out for delivery", "Delivered"];

function search(q) {
  const t = q.toLowerCase();
  const m = t.match(/(?:under|below|less than|within)\s*(?:₹|rs\.?|inr)?\s*(\d+)/);
  const max = m ? +m[1] : Infinity;
  const cats = categories.filter((c) => t.includes(c.name.toLowerCase().split(" ")[0])).map((c) => c.name);
  const words = t.split(/\W+/).filter((w) => w.length > 3);
  return products
    .map((p) => ({ p, s: words.filter((w) => (p.name + " " + (p.desc || "")).toLowerCase().includes(w)).length + (cats.includes(p.category) ? 2 : 0) }))
    .filter((x) => x.p.price <= max && x.s > 0)
    .sort((a, b) => b.s - a.s || b.p.rating - a.p.rating).slice(0, 4).map((x) => x.p.id);
}

// Used in demo mode (no server). Always formal.
export function localReply(q, { orders = [], user = null } = {}) {
  const t = q.toLowerCase();
  const out = (reply, ids = [], suggestions = []) => ({ reply, ids, suggestions });
  if (/^(hi|hello|hey|good (morning|afternoon|evening))\b/.test(t)) return out("Good day. How may I assist you?", [], START);
  if (/\b(thank|thanks)\b/.test(t)) return out("You are most welcome. Please let me know if there is anything further with which I may assist you.");
  if (/\b(track|status of|where is my)\b|\bmy orders?\b/.test(t)) {
    if (!user) return out("Kindly log in so that I may retrieve the details of your orders.");
    if (!orders.length) return out("I am unable to find any orders on your account at present. Once an order has been placed, its progress will be shown under My Orders.");
    const o = orders[0];
    return out(`Your most recent order, ${o.ref || o.id}, is currently at the stage "${STEPS[o.status]}". Further details are available under My Orders.`);
  }
  if (/\b(pay|payment|refund|upi|card)\b/.test(t)) return out("Payments are processed securely by Razorpay, and we do not store your card or UPI details. The time taken for a refund to reach you depends on your bank or payment provider. For further assistance, kindly visit the Customer Support page.");
  if (/\b(sell|seller|become a seller|open a store)\b/.test(t)) return out("To sell on VYORA, kindly select Become a Seller and complete the registration form. New stores are reviewed by our team and appear publicly once verified. Further guidance is available on the Seller Support page.");
  if (/\b(contact|support|complaint|complain|human)\b/.test(t)) return out("You may reach our team through the Contact page, and answers to common questions are available on the Customer Support page.");
  const ids = search(q);
  return ids.length
    ? out("Kindly find below the products that best match your request.", ids, ["Show me something less expensive", "How may I track my order?"])
    : out("I regret that I could not find a suitable match. You may wish to mention a category or a budget, for example, \"gifts under 1500\".", [], START);
}
