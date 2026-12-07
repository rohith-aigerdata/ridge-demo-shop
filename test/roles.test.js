import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { can } from "../src/auth/roles.js";

test("viewer cannot read secrets", () => assert.equal(can("viewer", "secret:read"), false));
test("agent role cannot rotate secrets", () => {
  assert.equal(can("admin", "secret:rotate"), true);
  assert.equal(can("agent", "secret:rotate"), false);
});
test("unknown roles get no permissions", () => {
  assert.equal(can("nobody", "secret:read"), false);
  assert.equal(can("constructor", "secret:read"), false);
});
test("schema has no plaintext column and audit log is append-only", () => {
  const sql = readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8").replace(/--.*$/gm, "");
  assert.doesNotMatch(sql, /plaintext|\bvalue\s+TEXT/i);
  assert.match(sql, /BEFORE UPDATE ON secret_audit_log/);
  assert.match(sql, /BEFORE DELETE ON secret_audit_log/);
});
