# GET /api/orders/:id missing not-found guard

`getOrder()` returns `undefined` for unknown ids, but the route handler
dereferenced `order.id` directly, crashing with a 500 instead of a 404.
Fixed by adding `if (!order) return res.status(404).json({ error: "order not found" })`
before use. Regression test: "unknown order is a 404" in test/app.test.js.
