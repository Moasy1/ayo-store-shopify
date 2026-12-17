/**
 * AYO Store — Swatches, Inline Sizing, Live Dynamic Bag Pricing, Bilingual Cart Reminder & Auto Bundle
 */
(function () {
  const DISCOUNT_PIATRES = 100000; // 1,000.00 EGP in piastres
  const isAr = (document.documentElement.lang || '').toLowerCase().startsWith('ar');
  const cfg = window.AYO_OFFER_CONFIG || {
    sneakersUrl: '/collections/sneakers',
    bagsUrl: '/collections/bags',
    sneakersProductIds: [],
    bagsProductIds: []
  };

  function formatLE(piastres) {
    const egp = (piastres / 100).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });
    return isAr ? `${egp} ج.م` : `LE ${egp}`;
  }

  // 1. Thumbnail Swatch Switching
  document.addEventListener('click', (e) => {
    const swatch = e.target.closest('[data-ayo-swatch]');
    if (!swatch) return;
    const card = swatch.closest('[data-ayo-card]');
    if (!card) return;

    card.querySelectorAll('[data-ayo-swatch]').forEach((el) => el.classList.remove('is-active'));
    swatch.classList.add('is-active');

    const img = card.querySelector('[data-ayo-card-img]');
    const priceEl = card.querySelector('[data-ayo-card-price]');
    const priceRow = card.querySelector('[data-ayo-price-row]');
    const atcBtn = card.querySelector('[data-ayo-atc]');

    if (img && swatch.dataset.variantImg) img.src = swatch.dataset.variantImg;
    if (priceEl && swatch.dataset.variantPrice) priceEl.textContent = swatch.dataset.variantPrice;
    if (priceRow && swatch.dataset.variantRawPrice) priceRow.dataset.rawPrice = swatch.dataset.variantRawPrice;

    if (atcBtn && swatch.dataset.variantId) {
      atcBtn.dataset.variantId = swatch.dataset.variantId;
      const available = swatch.dataset.variantAvailable !== 'false';
      atcBtn.disabled = !available;
    }

    // Filter inline size drawer buttons by chosen color when available
    const colorName = swatch.dataset.colorName;
    if (colorName) {
      card.querySelectorAll('[data-ayo-pick-variant]').forEach((sizeBtn) => {
        const match = !sizeBtn.dataset.variantColor || sizeBtn.dataset.variantColor === colorName;
        sizeBtn.style.display = match ? '' : 'none';
      });
    }
  });

  // 2. Inline Size Picker OR Direct Add To Cart
  document.addEventListener('click', async (e) => {
    const sizePickBtn = e.target.closest('[data-ayo-pick-variant]');
    if (sizePickBtn && !sizePickBtn.disabled) {
      const card = sizePickBtn.closest('[data-ayo-card]');
      card?.classList.remove('is-picking-size');
      await addVariantToCart(Number(sizePickBtn.dataset.ayoPickVariant));
      return;
    }

    if (e.target.closest('[data-ayo-close-sizes]')) {
      e.target.closest('[data-ayo-card]')?.classList.remove('is-picking-size');
      return;
    }

    const upsellBtn = e.target.closest('[data-ayo-upsell-add]');
    if (upsellBtn && !upsellBtn.disabled) {
      await addVariantToCart(Number(upsellBtn.dataset.ayoUpsellAdd));
      return;
    }

    const atcBtn = e.target.closest('[data-ayo-atc]');
    if (!atcBtn || atcBtn.disabled) return;

    const card = atcBtn.closest('[data-ayo-card]');
    if (card && card.dataset.hasSizes === 'true') {
      card.classList.toggle('is-picking-size');
      return;
    }

    await addVariantToCart(Number(atcBtn.dataset.variantId), Number(atcBtn.dataset.quantity || 1));
  });

  async function addVariantToCart(variantId, quantity = 1) {
    if (!variantId) return;
    try {
      await fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: variantId, quantity })
      });
      await refreshCartUI();
      openCartDrawer();
    } catch (err) {
      console.error('AYO Add to Cart failed:', err);
    }
  }

  // 3. Quantity & Remove inside Cart Drawer (/cart/change.js)
  document.addEventListener('click', async (e) => {
    const qtyBtn = e.target.closest('[data-ayo-qty-line]');
    if (!qtyBtn) return;

    const line = Number(qtyBtn.dataset.ayoQtyLine);
    const quantity = Number(qtyBtn.dataset.ayoNewQty);
    try {
      await fetch('/cart/change.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ line, quantity })
      });
      await refreshCartUI();
    } catch (err) {
      console.error('AYO Cart update failed:', err);
    }
  });

  // 4. Bundle Offer Evaluator
  function evaluateOffer(cart) {
    const sneakerIds = new Set(cfg.sneakersProductIds || []);
    const bagIds = new Set(cfg.bagsProductIds || []);
    let hasSneaker = false;
    const eligibleBags = [];

    (cart.items || []).forEach((item) => {
      if (sneakerIds.has(item.product_id)) hasSneaker = true;
      if (bagIds.has(item.product_id)) eligibleBags.push(item);
    });

    const hasBag = eligibleBags.length > 0;
    let estimatedDiscount = cart.total_discount || 0;
    if (estimatedDiscount === 0 && hasSneaker && hasBag) {
      const lowestBagPrice = Math.min(...eligibleBags.map((b) => b.original_price));
      estimatedDiscount = Math.min(DISCOUNT_PIATRES, lowestBagPrice);
    }
    return { hasSneaker, hasBag, estimatedDiscount };
  }

  // Update bag product cards dynamically when a Sneaker is in cart
  function syncDynamicBagCards(hasSneaker) {
    document.querySelectorAll('[data-ayo-card][data-offer-role="bag"]').forEach((card) => {
      const priceRow = card.querySelector('[data-ayo-price-row]');
      const badge = card.querySelector('[data-ayo-bag-badge]');
      const hint = card.querySelector('[data-ayo-bag-hint]');
      if (!priceRow) return;

      const raw = Number(priceRow.dataset.rawPrice || 0);
      if (hasSneaker) {
        const after = Math.max(0, raw - DISCOUNT_PIATRES);
        priceRow.innerHTML = `<span class="ayo-card__price--strike">${formatLE(raw)}</span> <span class="ayo-card__price--unlocked">${formatLE(after)}</span>`;
        if (badge) {
          badge.classList.add('is-unlocked');
          badge.textContent = isAr ? 'تم التفعيل: -١٬٠٠٠ ج.م' : 'Unlocked: -1,000 EGP';
        }
        if (hint) hint.style.display = 'none';
      } else {
        priceRow.innerHTML = `<p class="ayo-card__price" data-ayo-card-price>${formatLE(raw)}</p>`;
        if (badge) {
          badge.classList.remove('is-unlocked');
          badge.textContent = isAr ? 'خصم ١٬٠٠٠ ج.م مع السنيكرز' : '-1,000 EGP w/ Sneakers';
        }
        if (hint) hint.style.display = '';
      }
    });
  }

  async function refreshCartUI() {
    const res = await fetch('/cart.js');
    const cart = await res.json();

    document.querySelectorAll('[data-ayo-cart-count]').forEach((el) => {
      el.textContent = cart.item_count;
    });

    const { hasSneaker, hasBag, estimatedDiscount } = evaluateOffer(cart);
    syncDynamicBagCards(hasSneaker);

    const reminderSlot = document.getElementById('ayo-cart-reminder-slot');
    const itemsSlot = document.getElementById('ayo-cart-items-slot');
    const summarySlot = document.getElementById('ayo-cart-summary-slot');
    if (!reminderSlot || !itemsSlot || !summarySlot) return;

    if (hasSneaker && !hasBag) {
      reminderSlot.innerHTML = `
        <div class="ayo-cart-reminder">
          <div class="ayo-cart-reminder__text">${isAr ? 'باقي لك شنطة واحدة وتوفري ١٬٠٠٠ جنيه!' : 'You’re one bag away from saving 1,000 EGP!'}</div>
          <a href="${cfg.bagsUrl}" class="ayo-cart-reminder__cta">${isAr ? 'اختاري شنطتك' : 'Choose Your Bag'}</a>
        </div>`;
    } else if (hasBag && !hasSneaker) {
      reminderSlot.innerHTML = `
        <div class="ayo-cart-reminder">
          <div class="ayo-cart-reminder__text">${isAr ? 'باقي لك سنيكرز واحد وتوفري ١٬٠٠٠ جنيه!' : 'You’re one pair of sneakers away from saving 1,000 EGP!'}</div>
          <a href="${cfg.sneakersUrl}" class="ayo-cart-reminder__cta">${isAr ? 'اختاري السنيكرز' : 'Choose Your Sneakers'}</a>
        </div>`;
    } else if (hasSneaker && hasBag) {
      reminderSlot.innerHTML = `
        <div class="ayo-cart-reminder ayo-cart-reminder--unlocked">
          <div class="ayo-cart-reminder__text">${isAr ? 'تم تفعيل خصم ١٬٠٠٠ جنيه تلقائياً قبل الدفع (بدون كود)!' : '1,000 EGP Bundle Discount Unlocked — Applied automatically (no code needed)!'}</div>
        </div>`;
    } else {
      reminderSlot.innerHTML = '';
    }

    itemsSlot.innerHTML = (cart.items || [])
      .map(
        (item, idx) => `
      <div style="display:flex; gap:12px; padding:10px 0; border-bottom:1px solid #eee;">
        <img src="${item.image}" alt="${item.product_title}" style="width:68px;height:68px;object-fit:contain;border:1px solid #eee;">
        <div style="flex:1;">
          <div style="font-size:13px;font-weight:600;">${item.product_title}</div>
          <div style="font-size:12px;color:#666;">${item.variant_title || ''}</div>
          <div style="font-size:13px;font-weight:700;margin-top:4px;">${formatLE(item.original_line_price)}</div>
          <div style="display:flex; align-items:center; gap:8px; margin-top:6px;">
            <button type="button" data-ayo-qty-line="${idx + 1}" data-ayo-new-qty="${item.quantity - 1}" style="border:1px solid #ddd;background:#fff;width:24px;height:24px;cursor:pointer;">-</button>
            <span style="font-size:12px;font-weight:600;">${item.quantity}</span>
            <button type="button" data-ayo-qty-line="${idx + 1}" data-ayo-new-qty="${item.quantity + 1}" style="border:1px solid #ddd;background:#fff;width:24px;height:24px;cursor:pointer;">+</button>
            <button type="button" data-ayo-qty-line="${idx + 1}" data-ayo-new-qty="0" style="background:none;border:none;color:#777;font-size:11px;text-decoration:underline;cursor:pointer;">${isAr ? 'حذف' : 'Remove'}</button>
          </div>
        </div>
      </div>`
      )
      .join('');

    const originalSubtotal = cart.original_total_price || 0;
    const finalTotal = Math.max(0, originalSubtotal - estimatedDiscount);

    summarySlot.innerHTML = `
      <div class="ayo-cart-row">
        <span>${isAr ? 'الإجمالي قبل الخصم' : 'Subtotal (Before Discount)'}</span>
        <span>${formatLE(originalSubtotal)}</span>
      </div>
      ${
        estimatedDiscount > 0
          ? `<div class="ayo-cart-row ayo-cart-row--discount">
              <span>${isAr ? 'خصم العرض التلقائي' : 'Sneakers + Bag Offer (Auto)'}</span>
              <span>-${formatLE(estimatedDiscount)}</span>
            </div>`
          : ''
      }
      <div class="ayo-cart-row ayo-cart-row--total">
        <span>${isAr ? 'الإجمالي بعد الخصم' : 'Total (After Discount)'}</span>
        <span>${formatLE(finalTotal)}</span>
      </div>
      <p class="ayo-cart-rule-note">${isAr ? 'مرة واحدة لكل أوردر • بدون كود • لا يجمع مع خصومات أخرى' : 'Once per order • No code needed • Cannot be combined with other discounts'}</p>
    `;
  }

  function openCartDrawer() {
    const drawer = document.getElementById('ayo-cart-drawer');
    if (drawer) drawer.setAttribute('aria-hidden', 'false');
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-ayo-cart-open]')) {
      refreshCartUI().then(openCartDrawer).catch(openCartDrawer);
      return;
    }

    if (e.target.closest('[data-ayo-cart-close]')) {
      const drawer = document.getElementById('ayo-cart-drawer');
      if (drawer) {
        if (document.activeElement && drawer.contains(document.activeElement)) {
          document.activeElement.blur();
        }
        drawer.setAttribute('aria-hidden', 'true');
      }
    }
  });

  // Hydrate Cart Reminder & Dynamic Bag Pricing on initial page load
  document.addEventListener('DOMContentLoaded', () => {
    refreshCartUI().catch(() => {});
  });
})();
