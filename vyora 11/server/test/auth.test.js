import test from "node:test";
import assert from "node:assert/strict";
import jwt from "jsonwebtoken";

process.env.JWT_SECRET = "test-secret";
const { auth, sign } = await import("../src/auth.js");

const fakeRes = () => { const r = { code: 200 }; r.status = (c) => { r.code = c; return r; }; r.json = (b) => { r.body = b; return r; }; return r; };

test("blocks requests with no token", async () => {
  const res = fakeRes(); let called = false;
  await auth("seller")({ headers: {} }, res, () => { called = true; });
  assert.equal(res.code, 401); assert.equal(called, false);
});
test("blocks a forged token", async () => {
  const res = fakeRes();
  await auth()({ headers: { authorization: "Bearer " + jwt.sign({ id: "x", role: "admin" }, "wrong-secret") } }, res, () => {});
  assert.equal(res.code, 401);
});
test("sign() makes a token that verifies and carries the user id", () => {
  const t = sign({ _id: "abc", role: "buyer" });
  assert.equal(jwt.verify(t, "test-secret").id, "abc");
});
