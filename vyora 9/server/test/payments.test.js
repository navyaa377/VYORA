import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import { verifySignature } from "../src/payments.js";

const sig = (o, p, s) => crypto.createHmac("sha256", s).update(`${o}|${p}`).digest("hex");

test("accepts a correct signature", () => assert.equal(verifySignature("order_1", "pay_1", sig("order_1", "pay_1", "secret"), "secret"), true));
test("rejects a tampered payment id", () => assert.equal(verifySignature("order_1", "pay_2", sig("order_1", "pay_1", "secret"), "secret"), false));
test("rejects the wrong secret", () => assert.equal(verifySignature("order_1", "pay_1", sig("order_1", "pay_1", "other"), "secret"), false));
test("rejects a missing signature", () => assert.equal(verifySignature("order_1", "pay_1", undefined, "secret"), false));
