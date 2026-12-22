/**
 * AYO Store — New Year 2027 BOGO (Buy 1 Get 1 Free) Storefront & Cart Engine
 */
(function () {
  const isAr = (document.documentElement.lang || '').toLowerCase().startsWith('ar');
  const cfg = window.AYO_OFFER_CONFIG || {
    sneakersUrl: '/collections/shoes',
    bagsUrl: '/collections/bag',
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

    const colorName = swatch.dataset.colorName;
    if (colorName) {
      card.querySelectorAll('[data-ayo-pick-variant]').forEach((sizeBtn) => {
        const match = !sizeBtn.dataset.variantColor || sizeBtn.dataset.variantColor === colorName;
        sizeBtn.style.display = match ? '' : 'none';
      });
    }
  });

  // 2. Inline Size Picker, Upsell, OR Direct Add To Cart
  document.addEventListener('click', async (e) => {
    const sizePickBtn = e.target.closest('[data-ayo-pick-variant]');
    if (sizePickBtn && !sizePickBtn.disabled) {
      const card = sizePickBtn.closest('[data-ayo-card]');
      card?.classList.remove('is-picking-size');
      await addVariantToCart(Number(sizePickBtn.dataset.ayoPickVariant), 1);
      return;
    }

    if (e.target.closest('[data-ayo-close-sizes]')) {
      e.target.closest('[data-ayo-card]')?.classList.remove('is-picking-size');
      return;
    }

    const upsellBtn = e.target.closest('[data-ayo-upsell-add]');
    if (upsellBtn && !upsellBtn.disabled) {
      await addVariantToCart(Number(upsellBtn.dataset.ayoUpsellAdd), 1);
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

  // 4. BOGO Evaluator (Buy 1 Get 1 Free — Lower-Priced Eligible Unit is 100% Free)
  function evaluateBogo(cart) {
    const eligibleIds = new Set([...(cfg.sneakersProductIds || []), ...(cfg.bagsProductIds || [])]);
    const useAllIfUnconfigured = eligibleIds.size === 0;
    const units = [];

    (cart.items || []).forEach((item) => {
      if (useAllIfUnconfigured || eligibleIds.has(item.product_id)) {
        for (let q = 0; q < item.quantity; q += 1) {
          units.push({ item, price: item.original_price });
        }
      }
    });

    units.sort((a, b) => a.price - b.price);
    const totalEligibleQty = units.length;
    const bogoUnlocked = totalEligibleQty >= 2;
    const freeUnit = bogoUnlocked ? units[0] : null;
    const paidUnit = bogoUnlocked ? units[units.length - 1] : (units[0] || null);
    let estimatedDiscount = cart.total_discount || 0;
    if (estimatedDiscount === 0 && freeUnit) {
      estimatedDiscount = freeUnit.price;
    }

    return {
      totalEligibleQty,
      needSecond: totalEligibleQty === 1,
      singlePrice: totalEligibleQty === 1 ? units[0].price : 0,
      bogoUnlocked,
      paidUnit,
      freeUnit,
      estimatedDiscount
    };
  }

  function syncPairBuilderAndCards(bogo) {
    // Update Live 2-Slot Pair Builder in Hero if present
    const s1 = document.querySelector('[data-ayo-slot-1]');
    const s1Media = document.querySelector('[data-ayo-slot-1-media]');
    const s1Title = document.querySelector('[data-ayo-slot-1-title]');
    const s1Sub = document.querySelector('[data-ayo-slot-1-sub]');

    const s2 = document.querySelector('[data-ayo-slot-2]');
    const s2Media = document.querySelector('[data-ayo-slot-2-media]');
    const s2Title = document.querySelector('[data-ayo-slot-2-title]');
    const s2Sub = document.querySelector('[data-ayo-slot-2-sub]');
    const freePill = document.querySelector('[data-ayo-free-pill]');

    if (s1 && s1Media && s1Title && s1Sub) {
      if (bogo.paidUnit) {
        s1.classList.add('is-filled');
        s1Media.innerHTML = `<img src="${bogo.paidUnit.item.image}" alt="" style="width:100%;height:100%;object-fit:contain;">`;
        s1Title.textContent = bogo.paidUnit.item.product_title;
        s1Sub.textContent = formatLE(bogo.paidUnit.price);
      } else {
        s1.classList.remove('is-filled');
        s1Media.innerHTML = `<span style="font-weight:800;color:#543a83;">01</span>`;
        s1Title.textContent = isAr ? 'اختاري سنيكرز أو شنطة' : 'Choose Sneakers or Bag';
        s1Sub.textContent = isAr ? 'تصفحي السنيكرز ←' : 'Browse Sneakers →';
      }
    }

    if (s2 && s2Media && s2Title && s2Sub) {
      s2.classList.remove('is-filled', 'is-next-prompt');
      if (bogo.freeUnit) {
        s2.classList.add('is-filled');
        s2Media.innerHTML = `<img src="${bogo.freeUnit.item.image}" alt="" style="width:100%;height:100%;object-fit:contain;">`;
        s2Title.textContent = bogo.freeUnit.item.product_title;
        s2Sub.innerHTML = `<span style="text-decoration:line-through;color:#888;">${formatLE(bogo.freeUnit.price)}</span> <strong style="color:#15623a;">${formatLE(0)}</strong>`;
        if (freePill) freePill.textContent = isAr ? 'مجاناً ١٠٠٪' : '100% FREE';
      } else {
        if (bogo.needSecond) s2.classList.add('is-next-prompt');
        s2Media.innerHTML = `<span style="font-weight:800;color:#543a83;">02</span>`;
        s2Title.textContent = bogo.needSecond
          ? (isAr ? 'اختاري القطعة المجانية' : 'Pick Your FREE Item')
          : (isAr ? 'احصلي على الثانية مجاناً' : 'Get Any Bag or Pair FREE');
        s2Sub.textContent = isAr ? 'تصفحي الشنط ←' : 'Browse Bags →';
        if (freePill) freePill.textContent = isAr ? 'مجاناً' : 'FREE';
      }
    }

    // Update Product Cards dynamically when 1 item is in Cart
    document.querySelectorAll('[data-ayo-card]').forEach((card) => {
      const priceRow = card.querySelector('[data-ayo-price-row]');
      const badge = card.querySelector('[data-ayo-bogo-badge]');
      const hint = card.querySelector('[data-ayo-bogo-hint]');
      if (!priceRow) return;

      const raw = Number(priceRow.dataset.rawPrice || 0);
      const isFreeCandidate = bogo.needSecond && raw > 0 && raw <= bogo.singlePrice;
      if (isFreeCandidate) {
        priceRow.innerHTML = `<span class="ayo-card__price--strike">${formatLE(raw)}</span> <span class="ayo-card__price--unlocked">${formatLE(0)} (${isAr ? 'مجاناً' : 'FREE'})</span>`;
        if (badge) {
          badge.classList.add('is-unlocked');
          badge.textContent = isAr ? 'مجاناً مع اختيارك' : 'FREE as 2nd Item';
        }
        if (hint) hint.innerHTML = `<strong>${isAr ? 'مجاناً ١٠٠٪ كقطعة ثانية!' : 'FREE (LE 0.00) as 2nd item!'}</strong>`;
      } else {
        priceRow.innerHTML = `<p class="ayo-card__price" data-ayo-card-price>${formatLE(raw)}</p>`;
        if (badge) {
          badge.classList.remove('is-unlocked');
          badge.textContent = isAr ? 'قطعة + قطعة مجاناً' : 'Buy 1 Get 1 FREE';
        }
        if (hint) hint.textContent = isAr ? 'عرض رأس السنة • قطعة والثانية مجاناً' : 'New Year BOGO • 2nd item FREE';
      }
    });
  }

  async function refreshCartUI() {
    const res = await fetch('/cart.js');
    const cart = await res.json();

    document.querySelectorAll('[data-ayo-cart-count]').forEach((el) => {
      el.textContent = cart.item_count;
    });

    const bogo = evaluateBogo(cart);
    syncPairBuilderAndCards(bogo);

    const reminderSlot = document.getElementById('ayo-cart-reminder-slot');
    const itemsSlot = document.getElementById('ayo-cart-items-slot');
    const summarySlot = document.getElementById('ayo-cart-summary-slot');
    if (!reminderSlot || !itemsSlot || !summarySlot) return;

    if (bogo.needSecond) {
      reminderSlot.innerHTML = `
        <div class="ayo-cart-reminder">
          <div class="ayo-cart-reminder__text">${isAr ? '🎁 باقي لك قطعة واحدة وتحصلي عليها مجاناً!' : '🎁 You’re 1 item away from getting it FREE!'}</div>
          <a href="${cfg.bagsUrl}" class="ayo-cart-reminder__cta">${isAr ? 'اختاري القطعة المجانية' : 'Pick Your FREE Item'}</a>
        </div>`;
    } else if (bogo.bogoUnlocked) {
      reminderSlot.innerHTML = `
        <div class="ayo-cart-reminder ayo-cart-reminder--unlocked">
          <div class="ayo-cart-reminder__text">${isAr ? '✨ تم تفعيل عرض رأس السنة! القطعة الثانية مجاناً ١٠٠٪' : "✨ New Year's BOGO Unlocked — Your 2nd item is FREE!"}</div>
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
    const finalTotal = Math.max(0, originalSubtotal - bogo.estimatedDiscount);

    summarySlot.innerHTML = `
      <div class="ayo-cart-row">
        <span>${isAr ? 'الإجمالي قبل العرض' : 'Subtotal (Before BOGO)'}</span>
        <span>${formatLE(originalSubtotal)}</span>
      </div>
      ${
        bogo.estimatedDiscount > 0
          ? `<div class="ayo-cart-row ayo-cart-row--discount">
              <span>${isAr ? 'عرض رأس السنة (الثانية مجاناً)' : "New Year's BOGO (100% OFF)"}</span>
              <span>-${formatLE(bogo.estimatedDiscount)}</span>
            </div>`
          : ''
      }
      <div class="ayo-cart-row ayo-cart-row--total">
        <span>${isAr ? 'الإجمالي بعد العرض' : 'Total (After BOGO)'}</span>
        <span>${formatLE(finalTotal)}</span>
      </div>
      <p class="ayo-cart-rule-note">${isAr ? 'يطبق على القطعة الأقل سعراً • مرة واحدة لكل أوردر • بدون كود' : 'Applies to equal/lower-priced item • Once per order • No code needed'}</p>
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

  function initCountdowns() {
    const els = document.querySelectorAll('[data-ayo-countdown]');
    if (!els.length) return;
    function tick() {
      const now = Date.now();
      els.forEach((el) => {
        const raw = el.getAttribute('data-ayo-countdown') || '2027-01-01T00:00:00+02:00';
        const target = new Date(raw).getTime();
        const diffSec = Number.isFinite(target) ? Math.max(0, Math.floor((target - now) / 1000)) : 0;
        const d = el.querySelector('[data-cd-days]');
        const h = el.querySelector('[data-cd-hours]');
        const m = el.querySelector('[data-cd-mins]');
        const s = el.querySelector('[data-cd-secs]');
        if (d) d.textContent = String(Math.floor(diffSec / 86400)).padStart(2, '0');
        if (h) h.textContent = String(Math.floor((diffSec % 86400) / 3600)).padStart(2, '0');
        if (m) m.textContent = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
        if (s) s.textContent = String(diffSec % 60).padStart(2, '0');
      });
    }
    tick();
    setInterval(tick, 1000);
  }

  document.addEventListener('DOMContentLoaded', () => {
    initCountdowns();
    refreshCartUI().catch(() => {});
  });
})();
