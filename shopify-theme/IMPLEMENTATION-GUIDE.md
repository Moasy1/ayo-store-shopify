# AYO Store — Shopify Upload & New Year BOGO Automatic Discount Guide

## 0. How to Upload the Theme ZIP to Shopify Admin (3 Steps)
A complete, validated Shopify OS 2.0 package is ready at `AYO-Store-Theme.zip`:
1. In **Shopify Admin**, go to **Online Store → Themes**.
2. Click **Add theme → Upload zip file**.
3. Select **`c:\Users\hmanm\Downloads\AYO Store\AYO-Store-Theme.zip`** and click **Upload file**.
4. Click **Customize** → **Theme settings (gear icon) → BOGO / Offer Settings** and select your **Selected Sneakers Collection** and **Bags Collection**.

> *(Note: Shopify's GitHub integration requires `layout/`, `config/`, `sections/`, and `templates/` at the repository root—uploading `AYO-Store-Theme.zip` directly bypasses that restriction cleanly.)*

## 1. Complete Shopify OS 2.0 Structure Included
- `assets/ayo-pixi.css` — Pixi-inspired typography, AYO `#543a83` purple + champagne gold `#dfba8d` BOGO theme styling, framed thumbnail swatches, mobile 2-column grid, full-aspect-ratio mobile hero, +25% footer & mobile header typography, and TikTok reel layout.
- `assets/ayo-pixi.js` — Live 2-slot BOGO Pair Builder Dock, dynamic catalog card `FREE (LE 0.00)` pricing preview once 1st item is in cart, smart cart reminder, swatch switcher, and pre-checkout before/after discount summary.
- `snippets/ayo-product-card.liquid` — Reusable Pixi-style product card (`product.images.first` main image) with `Buy 1 Get 1 FREE` badge, wishlist icon, full-width `#543a83` `Add To Cart` button, and variant image swatches.
- `sections/ayo-offer-hero.liquid` — Home Page top section & Ads landing hero with New Year 2027 banner, live 2-slot BOGO Pair Builder Dock, countdown timer, and Trust Guarantees marquee.
- `sections/ayo-offer-collections.liquid` — Dual collection section (Sneakers + Bags) with EN/AR headers and dynamic BOGO state.
- `sections/ayo-cart-drawer.liquid` — Cart drawer with "People Also Buy" upsells, BOGO smart reminder, and before/after price summary before Checkout.
- `templates/page.new-year-bogo.json` & `templates/page.sneakers-bag-offer.json` — Page templates for direct Ads landing URLs (`/pages/new-year-bogo` or `/pages/sneakers-bag-offer`).

---

## 2. Setting Up the Dedicated Ads Landing Page (`/pages/new-year-bogo`)
1. In Shopify Admin, go to **Online Store → Pages → Add page**.
2. Title: `New Year BOGO`, URL handle: `new-year-bogo`.
3. Under **Theme template**, choose `new-year-bogo` (from `page.new-year-bogo.json`) — or keep `sneakers-bag-offer` if you already have Ads pointing to `/pages/sneakers-bag-offer` (both templates have the updated BOGO hero).
4. In **Online Store → Themes → Customize**, open that page and assign:
   - The New Year 2027 hero banner image (falls back to bundled `assets/hero-newyear-bogo.jpg`)
   - **Selected Sneakers Collection**
   - **Bags Collection**
5. Use `https://ayostoreegypt.com/pages/new-year-bogo` directly in Meta / TikTok / Google Ads.

---

## 3. Setting Up the Automatic BOGO Discount (Buy 1 Get 1 100% Free, Once Per Order, No Stacking)
In **Shopify Admin → Discounts → Create discount → Buy X get Y**:
- **Method:** `Automatic discount`
- **Title:** `New Year BOGO — 2nd Item FREE` (displayed automatically in Cart & Checkout)
- **Customer buys:**
  - `Minimum quantity of items`: `1`
  - `Any items from`: **Specific collections → Selected Sneakers & Bags** *(select both collections in the same picker so customers can pair 2 sneakers, 2 bags, or 1 sneaker + 1 bag — Shopify automatically discounts the equal or lower-priced item)*
- **Customer gets:**
  - `Quantity`: `1`
  - `Any items from`: **Specific collections → Selected Sneakers & Bags**
  - `At a discounted value`: **Free (`100% off`)**
- **Maximum uses per order:** Check **Set a maximum number of uses per order** → `1`
- **Combinations:** **Uncheck all** (`Product discounts`, `Order discounts`, `Shipping discounts`) so it cannot be combined with any other discount.
- **Active dates:** Set start date through **Jan 1, 2027**.

### Why this setup works cleanly:
1. **No discount code** required — Shopify automatically evaluates `/cart.js` and Checkout and makes the equal/lower-priced item `Free`.
2. **Dynamic catalog preview + Cart reminder** — While shopping, once a customer adds their 1st item, `ayo-pixi.js` highlights eligible equal-or-lower-priced items across the grid as **`FREE (LE 0.00)`**, updates the Hero Pair Builder Dock live, and shows the Cart Drawer breakdown (**Subtotal Before Discount**, **🎁 New Year's BOGO (100% FREE)**, and **Total After Discount**) before Checkout.
3. **Once per order & non-stackable** — Enforced natively by Shopify server-side at Checkout so no client-side manipulation is possible.
