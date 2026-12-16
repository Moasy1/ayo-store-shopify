# AYO Store — Shopify Implementation & Automatic Discount Guide

## 1. Files Included in `shopify-theme/`
- `assets/ayo-pixi.css` — Pixi-inspired typography, product cards, framed thumbnail swatches, mobile 2-column grid, offer hero banner, and cart reminder/summary styles.
- `assets/ayo-pixi.js` — Swatch switcher, Shopify `/cart/add.js` integration, smart cart reminder (`You’re one bag away from saving 1,000 EGP!`), and pre-checkout before/after discount breakdown.
- `snippets/ayo-product-card.liquid` — Reusable Pixi-style product card with wishlist icon, full-width flush `Add To Cart` button, centered title/price, and variant image swatches.
- `sections/ayo-offer-hero.liquid` — Home Page top section & Ads landing hero with composite banner, 3-line brief copy, and `Step 01` / `Step 02` buttons.
- `sections/ayo-offer-collections.liquid` — Dual collection section (Selected Sneakers + Bags) for the dedicated Ads page.
- `sections/ayo-cart-drawer.liquid` — Cart drawer with live reminder and before/after price summary before Checkout.
- `templates/page.sneakers-bag-offer.json` — Page template for the direct Ads landing URL (`/pages/sneakers-bag-offer`).

---

## 2. Setting Up the Dedicated Ads Landing Page (`/pages/sneakers-bag-offer`)
1. In Shopify Admin, go to **Online Store → Pages → Add page**.
2. Title: `Sneakers + Bag Offer`, URL handle: `sneakers-bag-offer`.
3. Under **Theme template**, choose `sneakers-bag-offer` (from `page.sneakers-bag-offer.json`).
4. In **Online Store → Themes → Customize**, open that page and assign:
   - The composite Sneakers + Bag banner image
   - **Selected Sneakers Collection**
   - **Bags Collection**
5. Use `https://ayostoreegypt.com/pages/sneakers-bag-offer` directly in Meta / TikTok / Google Ads.

---

## 3. Setting Up the Automatic 1,000 EGP Discount (No Code, Once Per Order, No Stacking)
In **Shopify Admin → Discounts → Create discount → Buy X get Y**:
- **Method:** `Automatic discount`
- **Title:** `Sneakers + Bag 1,000 EGP OFF` (displayed automatically in Cart & Checkout)
- **Customer buys:**
  - `Minimum quantity of items`: `1`
  - `Any items from`: **Specific collections → Selected Sneakers**
- **Customer gets:**
  - `Quantity`: `1`
  - `Any items from`: **Specific collections → Bags Collection**
  - `At a discounted value`: **Amount off each → `1,000.00 EGP`**
- **Maximum uses per order:** Check **Set a maximum number of uses per order** → `1`
- **Combinations:** **Uncheck all** (`Product discounts`, `Order discounts`, `Shipping discounts`) so it cannot be combined with any other discount.
- **Active dates:** Set start date + end date (5 days).

### Why this setup works cleanly:
1. **No discount code** required — Shopify automatically evaluates `/cart.js` and Checkout.
2. **Pre-Checkout visibility** — Shopify returns `total_discount` and `original_total_price` on `/cart.js`, and `ayo-pixi.js` renders both **Before Discount** and **After Discount** totals right inside the Cart Drawer before the customer hits Checkout.
3. **Once per order & non-stackable** — Enforced natively by Shopify server-side at Checkout so no client-side manipulation is possible.
