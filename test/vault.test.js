import test from "node:test";
import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { encryptSecret, decryptSecret } from "../src/vault.js";

const key = randomBytes(32);
const aad = "p1:hook";

test("round trip", () => {
  assert.equal(decryptSecret(key, encryptSecret(key, "s3cret", aad), aad), "s3cret");
});
test("fresh IV per encryption", () => {
  const p = "same plaintext, long enough that collisions are negligible";
  const a = encryptSecret(key, p, aad), b = encryptSecret(key, p, aad);
  assert.notDeepEqual(a.iv, b.iv);
  assert.notDeepEqual(a.ciphertext, b.ciphertext);
});
test("tampered ciphertext or tag throws", () => {
  const r = encryptSecret(key, "abc", aad);
  r.ciphertext[0] ^= 1;
  assert.throws(() => decryptSecret(key, r, aad));
  const r2 = encryptSecret(key, "abc", aad);
  r2.authTag[0] ^= 1;
  assert.throws(() => decryptSecret(key, r2, aad));
});
test("wrong AAD throws", () => {
  assert.throws(() => decryptSecret(key, encryptSecret(key, "abc", aad), "p2:hook"));
});
test("bad key length rejected", () => {
  assert.throws(() => encryptSecret(randomBytes(16), "x", aad));
});
