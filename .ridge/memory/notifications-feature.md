# Notifications are order-driven and in-memory

`src/notifications.js` holds an in-memory store (resets on restart, like `src/orders.js`).
`POST /api/orders` appends an `order_placed` notification; `GET /api/notifications`
returns them newest-first and `GET /api/notifications/:id` 404s on unknown ids.
The UI is a second static page, `public/notifications.html`, linked from the
storefront header — still no build step and no shared asset file, so its CSS is a
copy of the subset it needs from `index.html`.

Scope decided for the "notification page" issue: global list (no per-customer
filter), read-only (no read/unread state), served as plain static
`/notifications.html` with no extra Express route.
