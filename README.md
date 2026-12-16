# AYO Store — Custom Shopify Theme & Interactive Client Demo

Live Client Preview: **https://ayo-store-demo.vercel.app**  
Direct Ads Offer View: **https://ayo-store-demo.vercel.app/#/pages/sneakers-bag-offer**  
Express Checkout View: **https://ayo-store-demo.vercel.app/#/checkout**

## Project Structure

- `demo/` — Interactive bilingual (**English LTR / Arabic RTL**) client preview deployed on Vercel featuring:
  - Hero Bundle Offer Banner (`BAGS STARTING FROM 200 EGP` / `Get 1,000 EGP OFF any bag with selected sneakers` / `For 5 days only`) + `Step 01` & `Step 02` buttons
  - **TikTok-style mobile vertical reels** & **Desktop 3-column autoplay muted video grid** with sound toggle (`demo/assets/videos/`)
  - Bespoke AYO product cards with framed **thumbnail color swatches**, out-of-stock states, inline EU sneaker size picker (`36–41`), and perforated **Save Ribbon** (`-XX% OFF`)
  - Smart Cart Drawer with **Cart Reminders** (`You’re one bag away...` / `You’re one pair of sneakers away...`), **"People Also Buy"** upsells, and **Automatic `-1,000 EGP` Pre-Checkout Discount** (once per order, no code, non-stackable)
  - Express Checkout with **GPS Location Detection** & automatic **Egypt Governorate delivery rate calculation**

- `shopify-theme/` — Production **Shopify OS 2.0** Liquid sections, snippets, CSS/JS, page template (`templates/page.sneakers-bag-offer.json`), and setup guide (`IMPLEMENTATION-GUIDE.md`).
