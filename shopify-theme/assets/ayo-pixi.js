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

  // 4. BOGO Evaluator (Buy Sneakers, Get a Bag 100% Free — Once Per Order)
  function evaluateBogo(cart) {
    const sneakerIds = new Set(cfg.sneakersProductIds || []);
    const bagIds = new Set(cfg.bagsProductIds || []);
    const sneakerUnits = [];
    const bagUnits = [];

    (cart.items || []).forEach((item) => {
      const isSneaker = sneakerIds.has(item.product_id);
      const isBag = bagIds.has(item.product_id);
      for (let q = 0; q < item.quantity; q += 1) {
        const unit = { item, price: item.original_price };
        if (isSneaker) sneakerUnits.push(unit);
        else if (isBag) bagUnits.push(unit);
      }
    });

    sneakerUnits.sort((a, b) => b.price - a.price);
    bagUnits.sort((a, b) => a.price - b.price);

    const hasSneaker = sneakerUnits.length > 0;
    const hasBag = bagUnits.length > 0;
    const bogoUnlocked = hasSneaker && hasBag;
    const needBag = hasSneaker && !hasBag;
    const needSneaker = !hasSneaker && hasBag;
    const paidUnit = sneakerUnits[0] || null;
    const freeUnit = bogoUnlocked ? bagUnits[0] : null;
    const pendingBagUnit = needSneaker ? bagUnits[0] : null;

    let estimatedDiscount = cart.total_discount || 0;
    if (estimatedDiscount === 0 && freeUnit) {
      estimatedDiscount = freeUnit.price;
    }

    return {
      hasSneaker,
      hasBag,
      needBag,
      needSneaker,
      bogoUnlocked,
      paidUnit,
      freeUnit,
      pendingBagUnit,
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
        s1Title.textContent = bogo.needSneaker
          ? (isAr ? 'اختاري السنيكرز الآن' : 'Choose Your Sneakers')
          : (isAr ? 'اختاري السنيكرز' : 'Choose Your Sneakers');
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
      } else if (bogo.pendingBagUnit) {
        s2Media.innerHTML = `<img src="${bogo.pendingBagUnit.item.image}" alt="" style="width:100%;height:100%;object-fit:contain;">`;
        s2Title.textContent = bogo.pendingBagUnit.item.product_title;
        s2Sub.textContent = isAr ? 'أضيفي سنيكرز لتصبح مجاناً' : 'Add Sneakers → FREE';
        if (freePill) freePill.textContent = isAr ? 'مجاناً' : 'FREE';
      } else {
        if (bogo.needBag) s2.classList.add('is-next-prompt');
        s2Media.innerHTML = `<span style="font-weight:800;color:#543a83;">02</span>`;
        s2Title.textContent = bogo.needBag
          ? (isAr ? 'اختاري الشنطة المجانية!' : 'Pick Your FREE Bag!')
          : (isAr ? 'احصلي على أي شنطة مجاناً' : 'Get Any Bag 100% FREE');
        s2Sub.textContent = isAr ? 'تصفحي الشنط ←' : 'Browse Free Bags →';
        if (freePill) freePill.textContent = isAr ? 'مجاناً' : 'FREE';
      }
    }

    // Update Product Cards dynamically: ONLY for products in the configured Sneakers/Bags collections
    document.querySelectorAll('[data-ayo-card]').forEach((card) => {
      const priceRow = card.querySelector('[data-ayo-price-row]');
      const badge = card.querySelector('[data-ayo-bogo-badge]');
      const hint = card.querySelector('[data-ayo-bogo-hint]');
      const role = card.dataset.offerRole || '';
      if (!priceRow || (role !== 'sneaker' && role !== 'bag')) return;

      const raw = Number(priceRow.dataset.rawPrice || 0);
      const isFreeCandidate = bogo.needBag && role === 'bag' && raw > 0;
      if (isFreeCandidate) {
        priceRow.innerHTML = `<span class="ayo-card__price--strike">${formatLE(raw)}</span> <span class="ayo-card__price--unlocked">${formatLE(0)} (${isAr ? 'مجاناً' : 'FREE'})</span>`;
        if (badge) {
          badge.classList.add('is-unlocked');
          badge.textContent = isAr ? 'مجاناً مع السنيكرز' : 'FREE with Sneakers';
        }
        if (hint) hint.innerHTML = `<strong>${isAr ? 'مجاناً ١٠٠٪ (٠ ج.م) مع السنيكرز!' : 'FREE (LE 0.00) with your Sneakers!'}</strong>`;
      } else {
        priceRow.innerHTML = `<p class="ayo-card__price" data-ayo-card-price>${formatLE(raw)}</p>`;
        if (badge) {
          badge.classList.remove('is-unlocked');
          badge.textContent = role === 'bag'
            ? (isAr ? 'مجاناً مع السنيكرز' : 'FREE with Sneakers')
            : (isAr ? 'سنيكرز ← شنطة مجاناً' : 'Sneakers → Free Bag');
        }
        if (hint) {
          hint.textContent = role === 'bag'
            ? (isAr ? 'تتحول مجاناً عند إضافة سنيكرز' : 'Turns FREE (LE 0.00) with Sneakers')
            : (isAr ? 'افتحي الشنطة المجانية مع هذا السنيكرز' : 'Unlocks a FREE Bag automatically');
        }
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

    // Update Drawer Live Progress Bar
    const dpBar = document.getElementById('ayo-drawer-progress');
    if (dpBar) {
      const s1 = dpBar.querySelector('[data-dp-step-1]');
      const s2 = dpBar.querySelector('[data-dp-step-2]');
      const fill = dpBar.querySelector('[data-dp-fill]');
      const msg = dpBar.querySelector('[data-dp-msg]');
      s1?.classList.toggle('is-done', bogo.hasSneaker);
      s2?.classList.toggle('is-done', bogo.bogoUnlocked);
      dpBar.classList.toggle('is-unlocked', bogo.bogoUnlocked);
      if (fill) {
        fill.style.width = bogo.bogoUnlocked ? '100%' : bogo.hasSneaker || bogo.hasBag ? '55%' : '8%';
      }
      if (msg) {
        msg.innerHTML = bogo.bogoUnlocked
          ? (isAr ? `✨ تم التفعيل! وفرتي <strong>${formatLE(bogo.estimatedDiscount)}</strong>` : `✨ Offer Unlocked! You save <strong>${formatLE(bogo.estimatedDiscount)}</strong>`)
          : bogo.needBag
          ? (isAr ? '🎁 الخطوة ١ تمت! اختاري شنطتك المجانية بالأسفل' : '🎁 Step 1 Done! Claim your FREE Bag below')
          : bogo.needSneaker
          ? (isAr ? '👟 أضيفي سنيكرز لتصبح الشنطة مجاناً ١٠٠٪' : '👟 Add Sneakers to make your Bag 100% FREE')
          : (isAr ? 'أضيفي سنيكرز واحصلي على شنطة مجاناً ١٠٠٪' : 'Add Sneakers to unlock a Bag 100% FREE');
      }
    }

    // Update Inline Upsell / Free Bag Claim Rail inside Drawer
    const upsellHead = document.querySelector('[data-ayo-upsell-heading]');
    const upsellSub = document.querySelector('[data-ayo-upsell-sub]');
    if (upsellHead) {
      upsellHead.textContent = bogo.needBag
        ? (isAr ? '🎁 اختاري شنطتك المجانية (٠ ج.م)' : '🎁 Claim Your FREE Bag (LE 0.00)')
        : bogo.needSneaker
        ? (isAr ? '👟 اختاري السنيكرز لتفعيل العرض' : '👟 Pick Sneakers to Unlock Free Bag')
        : (isAr ? 'يشتري العملاء أيضاً' : 'People Also Buy');
    }
    if (upsellSub) {
      upsellSub.textContent = bogo.needBag ? (isAr ? 'ضغطة واحدة' : '1-Tap Free') : '';
    }
    const inCartIds = new Set((cart.items || []).map((i) => i.product_id));
    document.querySelectorAll('.ayo-upsell-card').forEach((card) => {
      const pid = Number(card.dataset.upsellProductId || 0);
      const role = card.dataset.upsellRole || '';
      const raw = Number(card.dataset.rawPrice || 0);
      const priceEl = card.querySelector('[data-upsell-price]');
      const btn = card.querySelector('[data-ayo-upsell-add]');
      card.style.display = inCartIds.has(pid) ? 'none' : '';
      const isFreeCard = bogo.needBag && role === 'bag' && raw > 0;
      card.classList.toggle('is-free-claim', isFreeCard);
      if (priceEl && raw > 0) {
        priceEl.innerHTML = isFreeCard
          ? `<span style="text-decoration:line-through;color:#888;font-size:10px;">${formatLE(raw)}</span> <strong style="color:#15623a;">${formatLE(0)}</strong>`
          : formatLE(raw);
      }
      if (btn) {
        btn.textContent = isFreeCard ? (isAr ? '+ احصلي مجاناً' : '+ Claim FREE') : (isAr ? '+ أضيفي' : '+ Add');
      }
    });

    if (bogo.needBag) {
      reminderSlot.innerHTML = `
        <div class="ayo-cart-reminder">
          <div class="ayo-cart-reminder__text">${isAr ? '🎁 باقي لك شنطة واحدة وتحصلي عليها مجاناً!' : '🎁 You’re 1 bag away from getting it FREE!'}</div>
          <a href="${cfg.bagsUrl}" class="ayo-cart-reminder__cta">${isAr ? 'تصفحي كل الشنط' : 'Browse All Bags'}</a>
        </div>`;
    } else if (bogo.needSneaker) {
      reminderSlot.innerHTML = `
        <div class="ayo-cart-reminder">
          <div class="ayo-cart-reminder__text">${isAr ? '👟 أضيفي سنيكرز لتحصلي على الشنطة مجاناً ١٠٠٪!' : '👟 Add Sneakers to get your Bag 100% FREE!'}</div>
          <a href="${cfg.sneakersUrl}" class="ayo-cart-reminder__cta">${isAr ? 'اختاري السنيكرز' : 'Choose Your Sneakers'}</a>
        </div>`;
    } else if (bogo.bogoUnlocked) {
      reminderSlot.innerHTML = `
        <div class="ayo-cart-reminder ayo-cart-reminder--unlocked">
          <div class="ayo-cart-reminder__text">${isAr ? '✨ تم تفعيل عرض رأس السنة! الشنطة مجاناً ١٠٠٪' : "✨ New Year's Offer Unlocked — Your Bag is FREE!"}</div>
        </div>`;
    } else {
      reminderSlot.innerHTML = '';
    }

    let freeBadgeAssigned = false;
    const freeKey = bogo.freeUnit ? bogo.freeUnit.item.key : null;

    itemsSlot.innerHTML = (cart.items || []).length
      ? (cart.items || [])
          .map((item, idx) => {
            const isFreeLine = !freeBadgeAssigned && freeKey && item.key === freeKey;
            if (isFreeLine) freeBadgeAssigned = true;
            const afterLine = isFreeLine ? Math.max(0, item.original_line_price - bogo.estimatedDiscount) : item.original_line_price;
            return `
      <div class="ayo-cart-item ${isFreeLine ? 'is-free-item' : ''}">
        <img src="${item.image}" alt="${item.product_title}" class="ayo-cart-item__img">
        <div style="flex:1; min-width:0;">
          ${isFreeLine ? `<span class="ayo-free-item-pill">🎁 ${isAr ? 'شنطة مجانية مع العرض' : 'FREE OFFER BAG'}</span>` : ''}
          <div style="font-size:13px;font-weight:700;color:#111;">${item.product_title}</div>
          <div style="font-size:11.5px;color:#666;">${item.variant_title || ''}</div>
          <div style="font-size:13px;font-weight:700;margin-top:4px;display:flex;align-items:center;gap:6px;">
            ${
              isFreeLine
                ? `<span style="text-decoration:line-through;color:#888;font-weight:500;">${formatLE(item.original_line_price)}</span>
                   <span style="color:#15623a;font-weight:800;">${formatLE(afterLine)}</span>`
                : `<span>${formatLE(item.original_line_price)}</span>`
            }
          </div>
          <div style="display:flex; align-items:center; gap:8px; margin-top:6px;">
            <button type="button" data-ayo-qty-line="${idx + 1}" data-ayo-new-qty="${item.quantity - 1}" style="border:1px solid #ddd;background:#fff;width:24px;height:24px;border-radius:4px;cursor:pointer;">-</button>
            <span style="font-size:12px;font-weight:600;">${item.quantity}</span>
            <button type="button" data-ayo-qty-line="${idx + 1}" data-ayo-new-qty="${item.quantity + 1}" style="border:1px solid #ddd;background:#fff;width:24px;height:24px;border-radius:4px;cursor:pointer;">+</button>
            <button type="button" data-ayo-qty-line="${idx + 1}" data-ayo-new-qty="0" style="background:none;border:none;color:#777;font-size:11px;text-decoration:underline;cursor:pointer;">${isAr ? 'حذف' : 'Remove'}</button>
          </div>
        </div>
      </div>`;
          })
          .join('')
      : `<p style="text-align:center;color:#666;padding:24px 0;font-size:13px;">${isAr ? 'السلة فارغة حالياً. اختاري السنيكرز أولاً!' : 'Your bag is empty. Pick Sneakers first to unlock a FREE Bag!'}</p>`;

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
              <span>${isAr ? 'عرض رأس السنة (الشنطة مجاناً)' : "New Year's Offer (FREE Bag)"}</span>
              <span>-${formatLE(bogo.estimatedDiscount)}</span>
            </div>`
          : ''
      }
      <div class="ayo-cart-row ayo-cart-row--total">
        <span>${isAr ? 'الإجمالي بعد العرض' : 'Total (After Offer)'}</span>
        <span>${formatLE(finalTotal)}</span>
      </div>
      <p class="ayo-cart-rule-note">${isAr ? 'اشتري سنيكرز + شنطة مجاناً • مرة واحدة لكل أوردر • بدون كود' : 'Buy Sneakers + Get 1 Bag FREE • Once per order • No code needed'}</p>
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
