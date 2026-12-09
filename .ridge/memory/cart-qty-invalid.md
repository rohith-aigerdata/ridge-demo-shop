---
name: cart-qty-invalid
description: How cartTotal treats missing/invalid item qty (SHOP-23)
---
cartTotal multiplies price by qty. Missing qty counts as 1; lines whose qty is not a positive integer are skipped (not a 422). Chosen by default after the plan; no human preference given.
