# cartTotal multiplies by quantity (FIXED in SHOP-15)

**STATUS: FIXED**

The bug was: `cartTotal()` in `src/app.js` looped cart items and added
`product.price` once per line, never multiplying by `item.qty`. This caused
`POST /api/cart/total` and `POST /api/orders` to under-charge for any line
with qty > 1, even though the UI sent and displayed the quantity.

**Fix:** Changed line in `cartTotal()` from `subtotal += product.price`
to `subtotal += product.price * item.qty`.

**Tests added:**
- "cart total multiplies by quantity" — single item with qty=3
- "cart total with multiple items and quantities" — multiple items with qty > 1

Both tests fail without the fix and pass with it, ensuring no regression.
