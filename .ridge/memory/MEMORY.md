# Project memory (SHOP / ridge-demo-shop)

- [cart-total-ignores-qty.md](cart-total-ignores-qty.md) — FIXED in SHOP-15: `cartTotal` now multiplies by `item.qty`.
- [storefront-is-one-static-file.md](storefront-is-one-static-file.md) — the whole UI lives in `public/index.html`; no build step, no external assets.
- [shipping-threshold.md](shipping-threshold.md) — shipping is $4.99 when subtotal < $50; free when >= $50.
- [running-tests.md](running-tests.md) — run `node --test test/app.test.js`; bare `node --test test/` fails on this Node version.
