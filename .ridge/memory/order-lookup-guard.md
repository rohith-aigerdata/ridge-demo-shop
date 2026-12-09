# GET /api/orders/:id lacked a not-found guard

`getOrder(id)` returns `undefined` for unknown ids, but the route handler
dereferenced `order.id` directly, crashing with a 500 instead of returning 404.
Fixed alongside the notifications page work (issue: "create a notification
page"). Always add the `if (!order) return res.status(404)...` guard before
accessing properties on any id-based lookup in this codebase.
