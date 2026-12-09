# Notifications feature (SHOP-24)

The original issue text ("create notification page for this") had no linked
issue/order/event context and the repo had no prior notification concept.
Since no answer to the clarifying questions was given before implementation
was approved, the scope decided was: a generic in-app notification feed,
populated when an order is placed (`Order <id> placed by <customer>`), shown
on a new `public/notifications.html` page via `GET /api/notifications`.

If a different trigger (e.g. low stock, shipping updates) was intended, the
store in `src/notifications.js` (`addNotification`/`listNotifications`) is
generic and can be called from other places without changing the API shape.
