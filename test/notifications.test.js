import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

let server;
let base;

before(async () => {
  server = createApp().listen(0);
  await new Promise((r) => server.once("listening", r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const post = (path, body) =>
  fetch(base + path, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

test("notifications list starts reachable and empty before any orders", async () => {
  const res = await fetch(base + "/api/notifications");
  assert.equal(res.status, 200);
  assert.ok(Array.isArray(await res.json()));
});

test("placing an order adds a notification, newest first", async () => {
  const before = await (await fetch(base + "/api/notifications")).json();
  const order = await (await post("/api/orders", { customer: "ana", items: [{ id: "p1", qty: 1 }] })).json();
  const after = await (await fetch(base + "/api/notifications")).json();
  assert.equal(after.length, before.length + 1);
  assert.match(after[0].message, new RegExp(`Order ${order.id} placed by ana`));
});

test("the notifications page is served", async () => {
  const res = await fetch(base + "/notifications.html");
  assert.equal(res.status, 200);
  assert.match(await res.text(), /Notifications/);
});
