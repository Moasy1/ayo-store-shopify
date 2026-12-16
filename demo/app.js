// ==========================================================================
// AYO Store — Full Bilingual Demo + TikTok Reels + Save Ribbon + Upsells + Geo Checkout
// ==========================================================================

const DISCOUNT_AMOUNT = 1000;

const DELIVERY_RATES = {
  cairo: { en: 'Cairo Standard Courier', ar: 'شحن القاهرة السريع', etaEn: '1–2 Business Days', etaAr: '١–٢ يوم عمل', fee: 65, sampleCity: 'Maadi, Cairo' },
  giza: { en: 'Giza Standard Courier', ar: 'شحن الجيزة السريع', etaEn: '1–2 Business Days', etaAr: '١–٢ يوم عمل', fee: 65, sampleCity: 'Sheikh Zayed, Giza' },
  alex: { en: 'Alexandria Express', ar: 'شحن الإسكندرية', etaEn: '2–3 Business Days', etaAr: '٢–٣ أيام عمل', fee: 85, sampleCity: 'Smouha, Alexandria' },
  delta: { en: 'Delta Governorates', ar: 'شحن محافظات الدلتا', etaEn: '2–3 Business Days', etaAr: '٢–٣ أيام عمل', fee: 85, sampleCity: 'Mansoura, Dakahlia' },
  canal: { en: 'Canal Cities Express', ar: 'شحن مدن القناة', etaEn: '3–4 Business Days', etaAr: '٣–٤ أيام عمل', fee: 110, sampleCity: 'Ismailia' },
  upper: { en: 'Upper Egypt Courier', ar: 'شحن الصعيد', etaEn: '3–4 Business Days', etaAr: '٣–٤ أيام عمل', fee: 110, sampleCity: 'Assiut' },
  redsea: { en: 'Red Sea & Sinai', ar: 'البحر الأحمر وسيناء', etaEn: '3–5 Business Days', etaAr: '٣–٥ أيام عمل', fee: 135, sampleCity: 'Hurghada' }
};

const I18N = {
  en: {
    demoTitle: 'AYO Store • Bespoke Experience',
    tabHome: 'Home Page',
    tabAds: 'Ads Landing Page',
    tabCart: 'Cart',
    tabCheckout: 'Checkout',
    adsLinkLabel: 'Ads URL:',
    copyBtn: 'Copy',
    announcement: 'FOR 5 DAYS ONLY • 1,000 EGP OFF ANY BAG WITH SELECTED SNEAKERS • AUTO-APPLIED IN CART',
    langSwitch: 'عربي',
    adsRouteLabel: 'Direct Ads Campaign Page:',
    backToHome: 'View Full Home Page',
    urgency: 'For 5 days only',
    heroTitle: 'BAGS STARTING FROM 200 EGP',
    heroSub: 'Get <strong>1,000 EGP OFF</strong> any bag with selected sneakers',
    ruleAuto: 'Auto-applied in cart',
    ruleNoCode: 'No code needed',
    ruleOnce: 'Once per order',
    step1Eyebrow: 'Step 01 — Pick Your Sneakers',
    step1Title: 'Sneakers Collection',
    step2Eyebrow: 'Step 02 — Pick Your Bag',
    step2Title: 'Bags Collection',
    addedBadge: '✓ Added',
    miniStep1: '01. Sneakers',
    miniStep2: '02. Bags',
    reelsEyebrow: 'WATCH IN ACTION',
    reelsTitle: 'CAMPAIGN REELS',
    reelsDesc: 'Autoplay muted for speed — tap sound on any reel to hear the offer breakdown',
    soundOff: 'Sound Off',
    soundOn: 'Sound On',
    nextReel: 'Next',
    topReel: 'Top',
    reel1Tag: 'BAGS FROM 200 EGP',
    reel2Tag: '1,000 EGP OFF AUTO',
    reel3Tag: 'FULL SET UNDER 5K',
    shopBagsBtn: 'Shop Bags →',
    shopSneakersBtn: 'Shop Sneakers →',
    buildBundleBtn: 'Build Your Set →',
    swipeReelHint: 'Swipe up/down on mobile for next video • Tap sound to unmute',
    col1Step: 'STEP 01',
    col1Title: 'SELECTED SNEAKERS',
    col1Desc: 'Pick your color swatch & EU size to qualify for 1,000 EGP OFF any bag',
    col2Step: 'STEP 02',
    col2Title: 'BAGS COLLECTION',
    col2Desc: 'Starting from <strong>LE 200.00</strong> when paired with any selected sneaker',
    filterLabel: 'Filter',
    sortFeatured: 'Sort',
    sortLow: 'Price: Low to High',
    sortHigh: 'Price: High to Low',
    shopByCat: 'CURATED BY AYO',
    catSneakers: 'Court Sneakers',
    catCrossbody: 'Crossbody Bags',
    catMini: 'Mini Baguettes',
    catDaily: 'Daily Essentials',
    cartPageTitle: 'YOUR SHOPPING BAG',
    continueShopping: '← Continue Shopping',
    navHome: 'HOME',
    navOffer: 'OFFER',
    navWishlist: 'WISHLIST',
    navCheckout: 'CHECKOUT',
    navCart: 'CART',
    drawerTitle: 'YOUR BAG',
    fullCartBtn: 'Full Cart',
    chooseSizeBtn: 'Choose Size & Add',
    addToCartBtn: 'Add To Cart',
    soldOutBtn: 'Sold Out',
    selectSizePrompt: 'Select EU Size:',
    bundleTagSneaker: 'Bundle Eligible',
    bundleTagBag: '-1,000 EGP w/ Sneakers',
    bagUnlockedTag: 'Unlocked: -1,000 EGP',
    withSneakers: 'With Sneakers:',
    peopleAlsoBuy: 'People Also Buy',
    quickAddBtn: '+ Add',
    offWord: 'OFF',
    saveWord: 'Save',
    wasWord: 'Was',
    nowWord: 'now',
    sellingFast: 'Selling fast',
    orderWhatsapp: 'Order on WhatsApp',
    reminderNeedBagTitle: 'You’re one bag away from saving 1,000 EGP!',
    reminderNeedBagSub: 'Pick any bag from the Bags Collection to unlock your automatic discount.',
    reminderNeedBagCta: 'Choose Your Bag',
    reminderNeedSneakerTitle: 'You’re one pair of sneakers away from saving 1,000 EGP!',
    reminderNeedSneakerSub: 'Add selected sneakers to get 1,000 EGP OFF your bag automatically.',
    reminderNeedSneakerCta: 'Choose Your Sneakers',
    reminderUnlockedTitle: '1,000 EGP Bundle Discount Unlocked!',
    reminderUnlockedSub: 'Applied automatically before checkout — no promo code needed.',
    reminderEmptyTitle: 'Save 1,000 EGP on any bag',
    reminderEmptySub: 'Add 1 selected sneaker + 1 bag to get 1,000 EGP OFF automatically.',
    emptyCart: 'Your bag is empty. Pick sneakers or a bag to start!',
    subtotalLabel: 'Subtotal (Before Discount)',
    discountLabel: 'Sneakers + Bag Offer (Auto)',
    deliveryLabel: 'Delivery Fee',
    totalLabel: 'Total (After Discount)',
    orderTotalLabel: 'Final Order Total',
    ruleDisclaimer: 'Once per order • No code needed • Cannot combine with other discounts',
    promoPlaceholder: 'Promo code (disabled during bundle)',
    applyBtn: 'Apply',
    checkoutBtn: 'Proceed to Checkout',
    removeBtn: 'Remove',
    sizeWord: 'Size',
    colorWord: 'Color',
    trackerIdle: 'Pick <strong>1 Sneaker</strong> + <strong>1 Bag</strong> for <strong>1,000 EGP OFF</strong> automatically',
    trackerUnlocked: '<strong>1,000 EGP OFF Unlocked!</strong> Auto-applied before checkout',
    trackerBtnCart: 'Review Discount',
    checkoutTitle: 'EXPRESS CHECKOUT',
    backToCart: '← Back to Cart',
    geoHeading: 'Auto-Detect Delivery Location',
    geoSub: 'Automatically calculates Egypt shipping rate & delivery time',
    detectBtn: 'Detect My Location',
    shippingInfoTitle: 'Shipping Details',
    fullNameLabel: 'Full Name',
    phoneLabel: 'Mobile Number',
    govLabel: 'Governorate (Auto-Rates)',
    cityLabel: 'Area / District',
    addressLabel: 'Street Address & Landmark',
    deliveryCaughtTitle: 'Detected Delivery Rate',
    paymentTitle: 'Payment Method',
    payCod: 'Cash on Delivery (COD)',
    payCard: 'Bank Card / Meeza / InstaPay',
    placeOrderBtn: 'Confirm Order'
  },
  ar: {
    demoTitle: 'AYO Store • تجربة مخصصة للعميل',
    tabHome: 'الرئيسية',
    tabAds: 'صفحة الإعلان',
    tabCart: 'السلة',
    tabCheckout: 'الدفع',
    adsLinkLabel: 'رابط الإعلان:',
    copyBtn: 'نسخ',
    announcement: 'لمدة ٥ أيام فقط • خصم ١٬٠٠٠ جنيه على أي شنطة مع سنيكرز مختارة • يطبق تلقائياً في السلة',
    langSwitch: 'English',
    adsRouteLabel: 'الرابط المباشر للحملات الإعلانية:',
    backToHome: 'عرض الصفحة الرئيسية',
    urgency: 'لمدة ٥ أيام فقط',
    heroTitle: 'شنط تبدأ من ٢٠٠ جنيه',
    heroSub: 'خصم <strong>١٬٠٠٠ جنيه</strong> على أي شنطة عند شراء سنيكرز مختارة',
    ruleAuto: 'يطبق تلقائياً في السلة',
    ruleNoCode: 'بدون كود خصم',
    ruleOnce: 'مرة واحدة لكل أوردر',
    step1Eyebrow: 'الخطوة ٠١ — اختاري السنيكرز',
    step1Title: 'كولكشن السنيكرز',
    step2Eyebrow: 'الخطوة ٠٢ — اختاري الشنطة',
    step2Title: 'كولكشن الشنط',
    addedBadge: '✓ تمت الإضافة',
    miniStep1: '٠١. السنيكرز',
    miniStep2: '٠٢. الشنط',
    reelsEyebrow: 'شاهدي العرض بالفيديو',
    reelsTitle: 'فيديوهات الحملة',
    reelsDesc: 'تشغيل تلقائي بدون صوت للسرعة — اضغطي على زر الصوت لسماع التفاصيل',
    soundOff: 'تشغيل الصوت',
    soundOn: 'كتم الصوت',
    nextReel: 'التالي',
    topReel: 'الأول',
    reel1Tag: 'شنط من ٢٠٠ ج.م',
    reel2Tag: 'خصم ١٬٠٠٠ ج.م تلقائي',
    reel3Tag: 'الطقم كامل تحت ٥ آلاف',
    shopBagsBtn: 'تسوقي الشنط ←',
    shopSneakersBtn: 'تسوقي السنيكرز ←',
    buildBundleBtn: 'اختاري طقمك ←',
    swipeReelHint: 'اسحبي لأعلى/أسفل للفيديو التالي • اضغطي على الصوت',
    col1Step: 'الخطوة ٠١',
    col1Title: 'سنيكرز مختارة',
    col1Desc: 'اختاري اللون والمقاس للحصول على خصم ١٬٠٠٠ جنيه على أي شنطة',
    col2Step: 'الخطوة ٠٢',
    col2Title: 'كولكشن الشنط',
    col2Desc: 'تبدأ من <strong>٢٠٠ ج.م</strong> عند إضافتها مع سنيكرز من الكولكشن',
    filterLabel: 'تصفية',
    sortFeatured: 'ترتيب',
    sortLow: 'السعر: من الأقل للأعلى',
    sortHigh: 'السعر: من الأعلى للأقل',
    shopByCat: 'اختيارات AYO',
    catSneakers: 'سنيكرز يومية',
    catCrossbody: 'شنط كروس بودي',
    catMini: 'ميني باجيت',
    catDaily: 'إطلالات يومية',
    cartPageTitle: 'سلة التسوق',
    continueShopping: 'العودة للتسوق →',
    navHome: 'الرئيسية',
    navOffer: 'العرض',
    navWishlist: 'المفضلة',
    navCheckout: 'الدفع',
    navCart: 'السلة',
    drawerTitle: 'سلة التسوق',
    fullCartBtn: 'عرض السلة',
    chooseSizeBtn: 'اختاري المقاس',
    addToCartBtn: 'أضيفي للسلة',
    soldOutBtn: 'غير متوفر',
    selectSizePrompt: 'اختاري المقاس:',
    bundleTagSneaker: 'مؤهل للعرض',
    bundleTagBag: 'خصم ١٬٠٠٠ ج.م مع السنيكرز',
    bagUnlockedTag: 'تم التفعيل: -١٬٠٠٠ ج.م',
    withSneakers: 'مع السنيكرز:',
    peopleAlsoBuy: 'يشتري العملاء أيضاً',
    quickAddBtn: '+ أضيفي',
    offWord: 'خصم',
    saveWord: 'وفري',
    wasWord: 'كان',
    nowWord: 'الآن',
    sellingFast: 'يباع بسرعة',
    orderWhatsapp: 'اطلبي واتساب',
    reminderNeedBagTitle: 'باقي لك شنطة واحدة وتوفري ١٬٠٠٠ جنيه!',
    reminderNeedBagSub: 'اختاري أي شنطة من كولكشن الشنط لتفعيل الخصم تلقائياً.',
    reminderNeedBagCta: 'اختاري شنطتك',
    reminderNeedSneakerTitle: 'باقي لك سنيكرز واحد وتوفري ١٬٠٠٠ جنيه!',
    reminderNeedSneakerSub: 'أضيفي سنيكرز من الكولكشن للحصول على خصم ١٬٠٠٠ جنيه على الشنطة.',
    reminderNeedSneakerCta: 'اختاري السنيكرز',
    reminderUnlockedTitle: 'تم تفعيل خصم ١٬٠٠٠ جنيه بنجاح!',
    reminderUnlockedSub: 'الخصم مطبق تلقائياً قبل الدفع — بدون كود خصم.',
    reminderEmptyTitle: 'وفري ١٬٠٠٠ جنيه على أي شنطة',
    reminderEmptySub: 'أضيفي سنيكرز + شنطة من الكولكشنين لتفعيل الخصم التلقائي.',
    emptyCart: 'السلة فارغة حالياً. اختاري سنيكرز أو شنطة للبدء!',
    subtotalLabel: 'الإجمالي قبل الخصم',
    discountLabel: 'خصم العرض التلقائي (بدون كود)',
    deliveryLabel: 'مصاريف الشحن',
    totalLabel: 'الإجمالي بعد الخصم',
    orderTotalLabel: 'الإجمالي النهائي للطلب',
    ruleDisclaimer: 'مرة واحدة لكل أوردر • بدون كود • لا يجمع مع خصومات أخرى',
    promoPlaceholder: 'كود الخصم (غير متاح مع العرض)',
    applyBtn: 'تطبيق',
    checkoutBtn: 'إتمام الطلب',
    removeBtn: 'حذف',
    sizeWord: 'مقاس',
    colorWord: 'اللون',
    trackerIdle: 'اختاري <strong>سنيكرز</strong> + <strong>شنطة</strong> واحصلي على خصم <strong>١٬٠٠٠ ج.م</strong> تلقائياً',
    trackerUnlocked: '<strong>تم تفعيل خصم ١٬٠٠٠ ج.م!</strong> مطبق تلقائياً قبل الدفع',
    trackerBtnCart: 'مراجعة الخصم',
    checkoutTitle: 'إتمام الطلب السريع',
    backToCart: 'العودة للسلة →',
    geoHeading: 'تحديد موقع التوصيل تلقائياً',
    geoSub: 'يحسب تكلفة الشحن ومدة التوصيل تلقائياً لمحافظتك',
    detectBtn: 'تحديد موقعي الآن',
    shippingInfoTitle: 'بيانات الشحن',
    fullNameLabel: 'الاسم الكامل',
    phoneLabel: 'رقم الموبايل',
    govLabel: 'المحافظة (حساب تلقائي)',
    cityLabel: 'المنطقة / الحي',
    addressLabel: 'العنوان بالتفصيل',
    deliveryCaughtTitle: 'تكلفة التوصيل المحتسبة',
    paymentTitle: 'طريقة الدفع',
    payCod: 'الدفع عند الاستلام',
    payCard: 'بطاقة بنكية / ميزة / إنستاباي',
    placeOrderBtn: 'تأكيد الطلب'
  }
};

const PRODUCTS = [
  {
    id: 'snk-court-01',
    role: 'sneaker',
    title: { en: 'The AYO Court 01-2401', ar: 'سنيكرز AYO كورت 01-2401' },
    price: 2850,
    compareAtPrice: 4200, // -32% OFF (Save LE 1,350)
    sizes: ['36', '37', '38', '39', '40', '41'],
    variants: [
      { id: 'snk-court-cream', color: { en: 'Cream Leather', ar: 'جلد كريمي' }, img: './assets/sneaker-cream.jpg', available: true },
      { id: 'snk-court-taupe', color: { en: 'Warm Taupe', ar: 'توب دافئ' }, img: './assets/sneaker-taupe.jpg', available: true },
      { id: 'snk-court-black', color: { en: 'Matte Black', ar: 'أسود مطفي' }, img: './assets/sneaker-black.jpg', available: true }
    ]
  },
  {
    id: 'snk-runner-02',
    role: 'sneaker',
    title: { en: 'The Gem Runner 01-3108', ar: 'سنيكرز جيم رانر 01-3108' },
    price: 3150,
    compareAtPrice: 4500, // -30% OFF (Save LE 1,350)
    sizes: ['36', '37', '38', '39', '40', '41'],
    variants: [
      { id: 'snk-runner-plum', color: { en: 'Plum & Cream', ar: 'برقوقي وكريمي' }, img: './assets/sneaker-plum.jpg', available: true },
      { id: 'snk-runner-stone', color: { en: 'Stone White', ar: 'أبيض حجري' }, img: './assets/sneaker-stone.jpg', available: true },
      { id: 'snk-runner-taupe', color: { en: 'Sand Suede', ar: 'شامواه رملي' }, img: './assets/sneaker-taupe.jpg', available: false }
    ]
  },
  {
    id: 'snk-noir-03',
    role: 'sneaker',
    title: { en: 'The Noir Low 01-1904', ar: 'سنيكرز نوار لو 01-1904' },
    price: 2650,
    compareAtPrice: 3800,
    sizes: ['36', '37', '38', '39', '40', '41'],
    variants: [
      { id: 'snk-noir-black', color: { en: 'Triple Black', ar: 'أسود كامل' }, img: './assets/sneaker-black.jpg', available: true },
      { id: 'snk-noir-cream', color: { en: 'Ivory Cream', ar: 'عاجي كريمي' }, img: './assets/sneaker-cream.jpg', available: true }
    ]
  },
  {
    id: 'snk-atelier-04',
    role: 'sneaker',
    title: { en: 'The Atelier Trainer 01-4420', ar: 'سنيكرز أتيليه 01-4420' },
    price: 3350,
    compareAtPrice: 4950,
    sizes: ['36', '37', '38', '39', '40', '41'],
    variants: [
      { id: 'snk-atelier-stone', color: { en: 'Stone Grey', ar: 'رمادي حجري' }, img: './assets/sneaker-stone.jpg', available: true },
      { id: 'snk-atelier-plum', color: { en: 'Amethyst Cream', ar: 'أرجواني كريمي' }, img: './assets/sneaker-plum.jpg', available: true },
      { id: 'snk-atelier-black', color: { en: 'Obsidian', ar: 'أوبسيديان' }, img: './assets/sneaker-black.jpg', available: true }
    ]
  },
  {
    id: 'bag-mini-01',
    role: 'bag',
    title: { en: 'The AYO Mini Baguette 026015', ar: 'شنطة ميني باجيت 026015' },
    price: 1200,
    compareAtPrice: 1850,
    sizes: ['One Size'],
    variants: [
      { id: 'bag-mini-plum', color: { en: 'Amethyst Plum', ar: 'أرجواني داكن' }, img: './assets/bag-plum.jpg', available: true },
      { id: 'bag-mini-ivory', color: { en: 'Ivory Cream', ar: 'أبيض عاجي' }, img: './assets/bag-ivory.jpg', available: true }
    ]
  },
  {
    id: 'bag-quilted-02',
    role: 'bag',
    title: { en: 'The Inez Crossbody 025999', ar: 'شنطة إينيز كروس 025999' },
    price: 2345,
    compareAtPrice: 3200,
    sizes: ['One Size'],
    variants: [
      { id: 'bag-inez-coffee', color: { en: 'Coffee', ar: 'بني قهوة' }, img: './assets/bag-coffee.jpg', available: true },
      { id: 'bag-inez-black', color: { en: 'Black', ar: 'أسود' }, img: './assets/bag-black.jpg', available: true },
      { id: 'bag-inez-camel', color: { en: 'Camel', ar: 'كاميل' }, img: './assets/bag-camel.jpg', available: true }
    ]
  },
  {
    id: 'bag-isadora-03',
    role: 'bag',
    title: { en: 'The Isadora Flap 026040', ar: 'شنطة إيزادورا 026040' },
    price: 1790,
    compareAtPrice: 2500,
    sizes: ['One Size'],
    variants: [
      { id: 'bag-isadora-ivory', color: { en: 'Ivory', ar: 'عاجي' }, img: './assets/bag-ivory.jpg', available: true },
      { id: 'bag-isadora-plum', color: { en: 'Plum', ar: 'برقوقي' }, img: './assets/bag-plum.jpg', available: true },
      { id: 'bag-isadora-black', color: { en: 'Black', ar: 'أسود' }, img: './assets/bag-black.jpg', available: true }
    ]
  },
  {
    id: 'bag-chain-04',
    role: 'bag',
    title: { en: 'The Cairo Chain Bag 026112', ar: 'شنطة كايرو تشين 026112' },
    price: 2145,
    compareAtPrice: 2950,
    sizes: ['One Size'],
    variants: [
      { id: 'bag-chain-camel', color: { en: 'Warm Camel', ar: 'كاميل دافئ' }, img: './assets/bag-camel.jpg', available: true },
      { id: 'bag-chain-coffee', color: { en: 'Espresso', ar: 'إسبريسو' }, img: './assets/bag-coffee.jpg', available: true },
      { id: 'bag-chain-black', color: { en: 'Matte Black', ar: 'أسود مطفي' }, img: './assets/bag-black.jpg', available: true }
    ]
  }
];

const state = {
  view: 'home',
  lang: 'en',
  cart: [],
  wishlist: new Set(),
  selectedVariants: {},
  pickingSizeId: null,
  sortSneakers: 'featured',
  sortBags: 'featured',
  onlyWishlistFilter: false,
  governorate: 'cairo',
  detectedZone: null
};

PRODUCTS.forEach((p) => {
  state.selectedVariants[p.id] = 0;
});

function t(key) {
  return I18N[state.lang][key] ?? I18N.en[key] ?? key;
}

function formatMoney(amount, noDecimals = false) {
  const num = Number(amount).toLocaleString('en-US', {
    minimumFractionDigits: noDecimals ? 0 : 2,
    maximumFractionDigits: noDecimals ? 0 : 2
  });
  return state.lang === 'ar' ? `${num} ج.م` : `LE ${num}`;
}

function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

// ---------- Save Ribbon HTML (Exact Ticket Notch Design) ----------
function buildSaveRibbonHTML(currentPrice, comparePrice) {
  if (!comparePrice || comparePrice <= currentPrice) return '';
  const saveAmt = comparePrice - currentPrice;
  const pct = Math.round((saveAmt / comparePrice) * 100);
  return `
    <div class="save-ribbon" role="status">
      <div class="save-ribbon__left">
        <span class="save-ribbon__pct">-${pct}%</span>
        <span class="save-ribbon__off">${t('offWord')}</span>
      </div>
      <div class="save-ribbon__right">
        <div class="save-ribbon__headline">${t('saveWord')} ${formatMoney(saveAmt, true)}</div>
        <div class="save-ribbon__sub">${t('wasWord')} ${formatMoney(comparePrice)} &middot; ${t('nowWord')} ${formatMoney(currentPrice)}</div>
      </div>
    </div>
  `;
}

// ---------- Bundle Offer Engine ----------
function computeCartMetrics() {
  let rawSubtotal = 0;
  let hasSneaker = false;
  const bagItems = [];

  state.cart.forEach((entry) => {
    const prod = getProduct(entry.productId);
    if (!prod) return;
    rawSubtotal += prod.price * entry.qty;
    if (prod.role === 'sneaker') hasSneaker = true;
    if (prod.role === 'bag') bagItems.push({ entry, prod });
  });

  const hasBag = bagItems.length > 0;
  let discountAmount = 0;
  let discountedBagVariantId = null;

  if (hasSneaker && hasBag) {
    const sortedBags = [...bagItems].sort((a, b) => a.prod.price - b.prod.price);
    const targetBag = sortedBags[0];
    discountedBagVariantId = targetBag.entry.variantId;
    discountAmount = Math.min(DISCOUNT_AMOUNT, targetBag.prod.price);
  }

  return {
    totalQty: state.cart.reduce((sum, i) => sum + i.qty, 0),
    rawSubtotal,
    hasSneaker,
    hasBag,
    discountAmount,
    discountedBagVariantId,
    finalTotal: Math.max(0, rawSubtotal - discountAmount)
  };
}

// ---------- Translations ----------
function applyStaticTranslations() {
  const isAr = state.lang === 'ar';
  document.documentElement.lang = state.lang;
  document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  document.getElementById('langToggleText').textContent = t('langSwitch');

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    const val = t(key);
    if (val.includes('<')) el.innerHTML = val;
    else el.textContent = val;
  });

  // Update mute labels preserving state
  document.querySelectorAll('.reel-mute-btn').forEach((btn) => {
    const on = btn.getAttribute('aria-pressed') === 'true';
    btn.querySelector('.reel-mute-text').textContent = on ? t('soundOn') : t('soundOff');
  });
}

// ---------- Catalog Cards ----------
function sortList(items, mode) {
  const copy = [...items];
  if (mode === 'price-asc') copy.sort((a, b) => a.price - b.price);
  if (mode === 'price-desc') copy.sort((a, b) => b.price - a.price);
  return copy;
}

function renderCardHTML(product, metrics) {
  const activeIdx = state.selectedVariants[product.id] || 0;
  const activeVar = product.variants[activeIdx] || product.variants[0];
  const isSaved = state.wishlist.has(product.id);
  const bagAfterOffer = Math.max(0, product.price - DISCOUNT_AMOUNT);
  const isPickingSize = state.pickingSizeId === product.id;
  const showDynamicUnlockedBagPrice = product.role === 'bag' && metrics.hasSneaker;

  const effectivePrice = showDynamicUnlockedBagPrice ? bagAfterOffer : product.price;
  const effectiveCompare = showDynamicUnlockedBagPrice ? product.price : product.compareAtPrice;
  const pctBadge = effectiveCompare > effectivePrice
    ? Math.round(((effectiveCompare - effectivePrice) / effectiveCompare) * 100)
    : 0;

  return `
    <article class="ayo-card ${isPickingSize ? 'is-picking-size' : ''}" data-product-id="${product.id}">
      <div class="ayo-card__media" data-open-pdp="${product.id}">
        <button type="button" class="ayo-card__wish ${isSaved ? 'is-saved' : ''}" data-wish-id="${product.id}" aria-label="Wishlist">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
          </svg>
        </button>

        ${
          pctBadge > 0
            ? `<span class="save-pill-badge">-${pctBadge}%</span>`
            : `<span class="ayo-card__tag">${t('bundleTagSneaker')}</span>`
        }

        <img src="${activeVar.img}" alt="${product.title[state.lang]} - ${activeVar.color[state.lang]}" />

        ${
          product.role === 'sneaker'
            ? `
          <div class="ayo-size-drawer">
            <div class="ayo-size-drawer__head">
              <span>${t('selectSizePrompt')}</span>
              <button type="button" class="ayo-size-drawer__close" data-close-size-drawer>&times;</button>
            </div>
            <div class="ayo-size-grid">
              ${product.sizes
                .map(
                  (sz) => `<button type="button" class="ayo-size-pill" data-pick-size="${sz}" data-pick-product="${product.id}">${sz}</button>`
                )
                .join('')}
            </div>
          </div>`
            : ''
        }
      </div>

      <div class="ayo-card__body">
        <h3 class="ayo-card__title" data-open-pdp="${product.id}">${product.title[state.lang]}</h3>
        <span class="ayo-card__color-name">${activeVar.color[state.lang]}</span>

        <div class="ayo-card__price-row">
          ${
            showDynamicUnlockedBagPrice
              ? `<span class="ayo-card__price--strike">${formatMoney(product.price)}</span>
                 <span class="ayo-card__price--unlocked">${formatMoney(bagAfterOffer)}</span>`
              : `<p class="ayo-card__price">${formatMoney(product.price)}</p>
                 <span class="ayo-card__price--strike">${formatMoney(product.compareAtPrice)}</span>`
          }
        </div>

        ${
          product.role === 'bag' && !showDynamicUnlockedBagPrice
            ? `<span class="ayo-card__offer-hint">${t('withSneakers')} <strong>${formatMoney(bagAfterOffer)}</strong></span>`
            : ''
        }

        <div class="ayo-card__swatches">
          ${product.variants
            .map(
              (v, idx) => `
            <button
              type="button"
              class="swatch-thumb ${idx === activeIdx ? 'is-active' : ''} ${!v.available ? 'is-oos' : ''}"
              title="${v.color[state.lang]}${!v.available ? ` (${t('soldOutBtn')})` : ''}"
              aria-label="${v.color[state.lang]}"
              data-swatch-product="${product.id}"
              data-swatch-idx="${idx}"
            >
              <img src="${v.img}" alt="${v.color[state.lang]}" />
            </button>`
            )
            .join('')}
        </div>

        <button
          type="button"
          class="ayo-card__atc"
          data-quick-atc="${product.id}"
          ${!activeVar.available ? 'disabled' : ''}
        >
          ${!activeVar.available ? t('soldOutBtn') : product.role === 'sneaker' ? t('chooseSizeBtn') : t('addToCartBtn')}
        </button>
      </div>
    </article>
  `;
}

function renderCatalogs() {
  const metrics = computeCartMetrics();
  let sneakers = PRODUCTS.filter((p) => p.role === 'sneaker');
  let bags = PRODUCTS.filter((p) => p.role === 'bag');

  if (state.onlyWishlistFilter) {
    sneakers = sneakers.filter((p) => state.wishlist.has(p.id));
    bags = bags.filter((p) => state.wishlist.has(p.id));
  }

  document.getElementById('sneakersGrid').innerHTML =
    sortList(sneakers, state.sortSneakers).map((p) => renderCardHTML(p, metrics)).join('') ||
    `<p style="grid-column:1/-1;text-align:center;color:#666;padding:24px;">No wishlist sneakers yet.</p>`;

  document.getElementById('bagsGrid').innerHTML =
    sortList(bags, state.sortBags).map((p) => renderCardHTML(p, metrics)).join('') ||
    `<p style="grid-column:1/-1;text-align:center;color:#666;padding:24px;">No wishlist bags yet.</p>`;

  const wishBadge = document.getElementById('wishCountBadge');
  wishBadge.textContent = state.wishlist.size;
  wishBadge.hidden = state.wishlist.size === 0;
}

// ---------- Cart Reminder + People Also Buy Upsells + Summary ----------
function buildReminderHTML(metrics, inDrawer) {
  const goAction = (targetId) =>
    inDrawer ? `data-reminder-jump="${targetId}"` : `data-cart-jump="${targetId}"`;

  if (metrics.hasSneaker && !metrics.hasBag) {
    return `
      <div class="reminder-box">
        <div class="reminder-box__title">${t('reminderNeedBagTitle')}</div>
        <div class="reminder-box__sub">${t('reminderNeedBagSub')}</div>
        <button type="button" class="reminder-box__btn" ${goAction('bagsSection')}>${t('reminderNeedBagCta')}</button>
      </div>`;
  }

  if (metrics.hasBag && !metrics.hasSneaker) {
    return `
      <div class="reminder-box">
        <div class="reminder-box__title">${t('reminderNeedSneakerTitle')}</div>
        <div class="reminder-box__sub">${t('reminderNeedSneakerSub')}</div>
        <button type="button" class="reminder-box__btn" ${goAction('sneakersSection')}>${t('reminderNeedSneakerCta')}</button>
      </div>`;
  }

  if (metrics.hasSneaker && metrics.hasBag) {
    return `
      <div class="reminder-box is-unlocked">
        <div class="reminder-box__title">${t('reminderUnlockedTitle')}</div>
        <div class="reminder-box__sub">${t('reminderUnlockedSub')}</div>
      </div>`;
  }

  return `
    <div class="reminder-box">
      <div class="reminder-box__title">${t('reminderEmptyTitle')}</div>
      <div class="reminder-box__sub">${t('reminderEmptySub')}</div>
    </div>`;
}

function buildPeopleAlsoBuyHTML(metrics) {
  const inCartProductIds = new Set(state.cart.map((c) => c.productId));
  let candidates = PRODUCTS.filter((p) => !inCartProductIds.has(p.id));

  // Prioritize complementary bundle category first!
  if (metrics.hasSneaker && !metrics.hasBag) {
    candidates.sort((a, b) => (a.role === 'bag' ? -1 : 1) - (b.role === 'bag' ? -1 : 1));
  } else if (metrics.hasBag && !metrics.hasSneaker) {
    candidates.sort((a, b) => (a.role === 'sneaker' ? -1 : 1) - (b.role === 'sneaker' ? -1 : 1));
  }

  const picks = candidates.slice(0, 4);
  if (picks.length === 0) return '';

  return `
    <div class="upsell-section">
      <h3 class="upsell-title">${t('peopleAlsoBuy')}</h3>
      <div class="upsell-rail">
        ${picks
          .map((p) => {
            const v = p.variants[0];
            const showBundlePrice = p.role === 'bag' && metrics.hasSneaker;
            const displayPrice = showBundlePrice ? Math.max(0, p.price - DISCOUNT_AMOUNT) : p.price;
            return `
              <div class="upsell-card">
                <img src="${v.img}" alt="${p.title[state.lang]}" class="upsell-card__img" />
                <div class="upsell-card__name">${p.title[state.lang]}</div>
                <div class="upsell-card__price">
                  ${formatMoney(displayPrice)}
                  ${showBundlePrice ? `<span class="price-strike" style="font-size:10px;">${formatMoney(p.price)}</span>` : ''}
                </div>
                <button type="button" class="upsell-card__btn" data-upsell-add="${p.id}">
                  ${t('quickAddBtn')}
                </button>
              </div>
            `;
          })
          .join('')}
      </div>
    </div>
  `;
}

function buildItemsHTML(metrics) {
  if (state.cart.length === 0) {
    return `<p style="text-align:center; color:#666; padding:26px 0; font-size:13.5px;">${t('emptyCart')}</p>`;
  }

  let discountShown = false;

  return state.cart
    .map((entry) => {
      const prod = getProduct(entry.productId);
      const variant = prod.variants.find((v) => v.id === entry.variantId) || prod.variants[0];
      const lineBefore = prod.price * entry.qty;
      let isDiscountedLine = false;
      let lineAfter = lineBefore;

      if (!discountShown && metrics.discountAmount > 0 && entry.variantId === metrics.discountedBagVariantId) {
        isDiscountedLine = true;
        discountShown = true;
        lineAfter = Math.max(0, lineBefore - metrics.discountAmount);
      }

      return `
        <div class="cart-item">
          <img src="${variant.img}" alt="${prod.title[state.lang]}" class="cart-item__img" />
          <div class="cart-item__info">
            <div class="cart-item__title">${prod.title[state.lang]}</div>
            <div class="cart-item__meta">${variant.color[state.lang]} &bull; ${t('sizeWord')} ${entry.size}</div>
            <div class="cart-item__pricing">
              ${
                isDiscountedLine
                  ? `<span class="price-strike">${formatMoney(lineBefore)}</span>
                     <span class="price-current">${formatMoney(lineAfter)}</span>
                     <span class="price-auto-tag">-${formatMoney(metrics.discountAmount)}</span>`
                  : `<span class="price-current">${formatMoney(lineBefore)}</span>`
              }
            </div>
            <div>
              <div class="cart-qty">
                <button type="button" data-qty-delta="-1" data-entry-key="${entry.variantId}__${entry.size}">-</button>
                <span>${entry.qty}</span>
                <button type="button" data-qty-delta="1" data-entry-key="${entry.variantId}__${entry.size}">+</button>
              </div>
              <button type="button" class="cart-remove" data-remove-key="${entry.variantId}__${entry.size}">${t('removeBtn')}</button>
            </div>
          </div>
        </div>
      `;
    })
    .join('');
}

function buildSummaryHTML(metrics) {
  return `
    <div class="summary-box">
      <div class="summary-row">
        <span>${t('subtotalLabel')}</span>
        <span>${formatMoney(metrics.rawSubtotal)}</span>
      </div>
      ${
        metrics.discountAmount > 0
          ? `<div class="summary-row is-discount">
              <span>${t('discountLabel')}</span>
              <span>-${formatMoney(metrics.discountAmount)}</span>
            </div>`
          : ''
      }
      <div class="summary-row is-total">
        <span>${t('totalLabel')}</span>
        <span>${formatMoney(metrics.finalTotal)}</span>
      </div>
      <p class="summary-note">${t('ruleDisclaimer')}</p>

      <div class="promo-test">
        <input type="text" placeholder="${t('promoPlaceholder')}" aria-label="Promo code" />
        <button type="button" data-try-promo>${t('applyBtn')}</button>
      </div>

      <button type="button" class="checkout-btn" data-go-checkout ${state.cart.length === 0 ? 'disabled style="opacity:0.5;cursor:not-allowed;"' : ''}>
        ${t('checkoutBtn')} &bull; ${formatMoney(metrics.finalTotal)}
      </button>
    </div>
  `;
}

// ---------- Custom Checkout Page Rendering & Location Rate Catcher ----------
function renderCheckoutView() {
  const metrics = computeCartMetrics();
  const rate = DELIVERY_RATES[state.governorate] || DELIVERY_RATES.cairo;
  const finalWithShipping = metrics.finalTotal + (state.cart.length > 0 ? rate.fee : 0);

  const statusBox = document.getElementById('geoStatusBox');
  if (state.detectedZone && statusBox) {
    const detRate = DELIVERY_RATES[state.detectedZone];
    const detText = state.lang === 'ar'
      ? `تم تحديد الموقع: ${detRate.sampleCity}`
      : `Location Matched: ${detRate.sampleCity}`;
    statusBox.hidden = false;
    statusBox.innerHTML = `${detText} &rarr; <strong>${state.lang === 'ar' ? detRate.ar : detRate.en} (${formatMoney(detRate.fee)})</strong>`;
  }

  document.getElementById('chkGov').value = state.governorate;

  const rateLabel = state.lang === 'ar' ? rate.ar : rate.en;
  const etaLabel = state.lang === 'ar' ? rate.etaAr : rate.etaEn;

  document.getElementById('deliveryRateBox').innerHTML = `
    <div>
      <strong>${rateLabel}</strong>
      <div style="font-size:11.5px; color:var(--ink-soft);">${etaLabel}</div>
    </div>
    <strong style="color:var(--ayo-purple); font-size:15px;">${formatMoney(rate.fee)}</strong>
  `;

  document.getElementById('checkoutSummaryCard').innerHTML = `
    <h2 style="margin:0 0 12px; font-size:15px;">${t('drawerTitle')} (${metrics.totalQty})</h2>
    <div style="max-height:240px; overflow-y:auto; margin-bottom:12px;">
      ${buildItemsHTML(metrics)}
    </div>
    <div class="summary-box">
      <div class="summary-row">
        <span>${t('subtotalLabel')}</span>
        <span>${formatMoney(metrics.rawSubtotal)}</span>
      </div>
      ${
        metrics.discountAmount > 0
          ? `<div class="summary-row is-discount">
              <span>${t('discountLabel')}</span>
              <span>-${formatMoney(metrics.discountAmount)}</span>
            </div>`
          : ''
      }
      <div class="summary-row">
        <span>${t('deliveryLabel')} (${rateLabel})</span>
        <span>${state.cart.length > 0 ? formatMoney(rate.fee) : formatMoney(0)}</span>
      </div>
      <div class="summary-row is-total">
        <span>${t('orderTotalLabel')}</span>
        <span>${formatMoney(finalWithShipping)}</span>
      </div>
    </div>
  `;
}

function classifyEgyptCoordinates(lat, lng) {
  if (lat >= 30.9 && lng < 30.4) return 'alex';
  if (lat >= 30.3 && lat < 31.6 && lng >= 30.4 && lng < 31.8) return 'delta';
  if (lng >= 31.9 && lat >= 29.8) return 'canal';
  if (lat >= 29.9 && lat <= 30.2 && lng >= 31.15) return 'cairo';
  if (lat >= 29.8 && lat <= 30.2 && lng < 31.15) return 'giza';
  if (lat < 29.5 && lng >= 32.5) return 'redsea';
  if (lat < 29.5) return 'upper';
  return 'cairo';
}

function detectCustomerLocation() {
  const statusBox = document.getElementById('geoStatusBox');
  statusBox.hidden = false;
  statusBox.textContent = state.lang === 'ar' ? 'جاري تحديد موقعك وحساب مصاريف الشحن...' : 'Detecting your GPS location & calculating delivery rate...';

  const applyDetectedZone = (zoneKey) => {
    state.governorate = zoneKey;
    state.detectedZone = zoneKey;
    const rate = DELIVERY_RATES[zoneKey];
    document.getElementById('chkGov').value = zoneKey;
    if (!document.getElementById('chkCity').value) {
      document.getElementById('chkCity').value = rate.sampleCity;
    }
    renderCheckoutView();
  };

  if (!navigator.geolocation) {
    applyDetectedZone('cairo');
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const { latitude, longitude } = pos.coords;
      applyDetectedZone(classifyEgyptCoordinates(latitude, longitude));
    },
    () => {
      applyDetectedZone('cairo');
    },
    { timeout: 3500 }
  );
}

function renderCartAndBundleState() {
  const metrics = computeCartMetrics();

  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = metrics.totalQty;
  });

  document.getElementById('step1Check').hidden = !metrics.hasSneaker;
  document.getElementById('step2Check').hidden = !metrics.hasBag;
  document.getElementById('miniStep1').classList.toggle('is-done', metrics.hasSneaker);
  document.getElementById('miniStep2').classList.toggle('is-done', metrics.hasBag);

  const tracker = document.getElementById('bundleTracker');
  const trackerText = document.getElementById('bundleTrackerText');
  const trackerBtn = document.getElementById('bundleTrackerAction');
  tracker.classList.remove('is-unlocked', 'is-partial');

  if (metrics.hasSneaker && metrics.hasBag) {
    tracker.classList.add('is-unlocked');
    trackerText.innerHTML = `${t('trackerUnlocked')} (${formatMoney(metrics.rawSubtotal)} &rarr; <strong>${formatMoney(metrics.finalTotal)}</strong>)`;
    trackerBtn.hidden = false;
    trackerBtn.textContent = t('trackerBtnCart');
  } else if (metrics.hasSneaker) {
    tracker.classList.add('is-partial');
    trackerText.innerHTML = `<strong>${t('reminderNeedBagTitle')}</strong>`;
    trackerBtn.hidden = false;
    trackerBtn.textContent = t('reminderNeedBagCta');
  } else if (metrics.hasBag) {
    tracker.classList.add('is-partial');
    trackerText.innerHTML = `<strong>${t('reminderNeedSneakerTitle')}</strong>`;
    trackerBtn.hidden = false;
    trackerBtn.textContent = t('reminderNeedSneakerCta');
  } else {
    trackerText.innerHTML = t('trackerIdle');
    trackerBtn.hidden = true;
  }

  document.getElementById('drawerReminderSlot').innerHTML = buildReminderHTML(metrics, true);
  document.getElementById('drawerItemsSlot').innerHTML = buildItemsHTML(metrics);
  document.getElementById('drawerUpsellSlot').innerHTML = buildPeopleAlsoBuyHTML(metrics);
  document.getElementById('drawerSummarySlot').innerHTML = buildSummaryHTML(metrics);

  document.getElementById('cartPageReminder').innerHTML = buildReminderHTML(metrics, false);
  document.getElementById('cartPageItems').innerHTML = buildItemsHTML(metrics);
  document.getElementById('cartPageSummary').innerHTML = buildSummaryHTML(metrics);

  renderCatalogs();
  renderCheckoutView();
}

// ---------- Cart Mutations ----------
function addToCart(productId, variantIdx, size) {
  const prod = getProduct(productId);
  if (!prod) return;
  const variant = prod.variants[variantIdx] || prod.variants[0];
  if (!variant.available) return;

  const chosenSize = size || prod.sizes[0];
  const existing = state.cart.find((item) => item.variantId === variant.id && item.size === chosenSize);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ productId, variantId: variant.id, size: chosenSize, qty: 1 });
  }

  state.pickingSizeId = null;
  renderCartAndBundleState();
  openCartDrawer();

  const metrics = computeCartMetrics();
  if (metrics.hasSneaker && metrics.hasBag) {
    showToast(t('reminderUnlockedTitle'));
  } else {
    showToast(`${prod.title[state.lang]} (${variant.color[state.lang]})`);
  }
}

// ---------- PDP Quick View Modal (with Exact Ticket Save Ribbon + WhatsApp + Selling Fast) ----------
function openPDP(productId) {
  const prod = getProduct(productId);
  if (!prod) return;
  let varIdx = state.selectedVariants[productId] || 0;
  let chosenSize = prod.sizes[0];

  const modal = document.getElementById('pdpModal');
  const body = document.getElementById('pdpBody');

  function renderPDP() {
    const activeVar = prod.variants[varIdx] || prod.variants[0];
    const metrics = computeCartMetrics();
    const bagUnlocked = prod.role === 'bag' && metrics.hasSneaker;
    const displayPrice = bagUnlocked ? Math.max(0, prod.price - DISCOUNT_AMOUNT) : prod.price;
    const displayCompare = bagUnlocked ? prod.price : prod.compareAtPrice;
    const pct = displayCompare > displayPrice ? Math.round(((displayCompare - displayPrice) / displayCompare) * 100) : 0;

    body.innerHTML = `
      <div class="pdp-layout">
        <div class="pdp-stage" style="position:relative;">
          ${pct > 0 ? `<span class="save-pill-badge">-${pct}%</span>` : ''}
          <img src="${activeVar.img}" alt="${prod.title[state.lang]}" />
        </div>
        <div>
          <h2 class="pdp-title">${prod.title[state.lang]}</h2>
          <div style="display:flex; align-items:baseline; gap:10px; margin:6px 0 4px;">
            <div class="pdp-price" style="margin:0;">${formatMoney(displayPrice)}</div>
            ${displayCompare > displayPrice ? `<span class="price-strike" style="font-size:15px;">${formatMoney(displayCompare)}</span>` : ''}
          </div>

          ${buildSaveRibbonHTML(displayPrice, displayCompare)}

          <div class="pdp-selling-fast">${t('sellingFast')}</div>

          <div class="pdp-label">${t('colorWord')}: <strong>${activeVar.color[state.lang]}</strong></div>
          <div class="ayo-card__swatches" style="margin-bottom:14px;">
            ${prod.variants
              .map(
                (v, i) => `
              <button type="button" class="swatch-thumb ${i === varIdx ? 'is-active' : ''} ${!v.available ? 'is-oos' : ''}" data-pdp-var="${i}">
                <img src="${v.img}" alt="${v.color[state.lang]}" />
              </button>`
              )
              .join('')}
          </div>

          <div class="pdp-label">${t('sizeWord')}: <strong>${chosenSize}</strong></div>
          <div class="pdp-sizes">
            ${prod.sizes
              .map(
                (s) => `
              <button type="button" class="size-box ${s === chosenSize ? 'is-active' : ''}" data-pdp-size="${s}">${s}</button>`
              )
              .join('')}
          </div>

          <button type="button" class="checkout-btn" id="pdpAddBtn" ${!activeVar.available ? 'disabled' : ''}>
            ${!activeVar.available ? t('soldOutBtn') : t('addToCartBtn')}
          </button>

          <button type="button" class="pdp-wa-btn" id="pdpWaBtn">
            <span>&#128172;</span>
            <span>${t('orderWhatsapp')}</span>
          </button>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-pdp-var]').forEach((btn) => {
      btn.addEventListener('click', () => {
        varIdx = Number(btn.dataset.pdpVar);
        state.selectedVariants[productId] = varIdx;
        renderCatalogs();
        renderPDP();
      });
    });

    body.querySelectorAll('[data-pdp-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        chosenSize = btn.dataset.pdpSize;
        renderPDP();
      });
    });

    document.getElementById('pdpAddBtn').addEventListener('click', () => {
      closePDP();
      addToCart(productId, varIdx, chosenSize);
    });

    document.getElementById('pdpWaBtn').addEventListener('click', () => {
      showToast(`WhatsApp Order: ${prod.title[state.lang]} (${activeVar.color[state.lang]} • ${chosenSize})`);
    });
  }

  renderPDP();
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
}

function closePDP() {
  const modal = document.getElementById('pdpModal');
  if (document.activeElement && modal.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
}

// ---------- View Routing ----------
function setView(viewName) {
  state.view = viewName;
  const storefront = document.getElementById('storefrontView');
  const cartPage = document.getElementById('cartPageView');
  const checkoutPage = document.getElementById('checkoutPageView');
  const adsBanner = document.getElementById('adsRouteBanner');
  const homeEditorial = document.getElementById('homeEditorialSection');

  document.querySelectorAll('.demo-tab').forEach((tab) => {
    const active = tab.dataset.viewTarget === viewName;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  storefront.hidden = viewName === 'cart' || viewName === 'checkout';
  cartPage.hidden = viewName !== 'cart';
  checkoutPage.hidden = viewName !== 'checkout';

  if (viewName === 'home' || viewName === 'offer') {
    adsBanner.hidden = viewName !== 'offer';
    homeEditorial.hidden = viewName === 'offer';
  }

  if (viewName === 'checkout') {
    document.getElementById('checkoutForm').hidden = false;
    document.getElementById('orderConfirmedBox').hidden = true;
    renderCheckoutView();
  }

  if (viewName === 'offer') window.location.hash = '#/pages/sneakers-bag-offer';
  else if (viewName === 'cart') window.location.hash = '#/cart';
  else if (viewName === 'checkout') window.location.hash = '#/checkout';
  else window.location.hash = '#/';

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openCartDrawer() {
  const d = document.getElementById('cartDrawer');
  d.classList.add('is-open');
  d.setAttribute('aria-hidden', 'false');
}

function closeCartDrawer() {
  const d = document.getElementById('cartDrawer');
  if (document.activeElement && d.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  d.classList.remove('is-open');
  d.setAttribute('aria-hidden', 'true');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove('is-visible'), 2800);
}

// ---------- Event Listeners ----------
document.addEventListener('click', (e) => {
  const viewBtn = e.target.closest('[data-view-target]');
  if (viewBtn) {
    e.preventDefault();
    if (viewBtn.hasAttribute('data-close-cart')) closeCartDrawer();
    setView(viewBtn.dataset.viewTarget);
    return;
  }

  // TikTok Hero Video Sound Toggle (Unmuting one mutes the rest)
  const muteBtn = e.target.closest('[data-mute-reel]');
  if (muteBtn) {
    const idx = Number(muteBtn.dataset.muteReel);
    const cards = document.querySelectorAll('.reel-card');
    const targetCard = cards[idx];
    const targetVid = targetCard?.querySelector('video');
    if (!targetVid) return;

    const willUnmute = targetVid.muted;
    cards.forEach((c) => {
      const v = c.querySelector('video');
      const b = c.querySelector('.reel-mute-btn');
      if (v) v.muted = true;
      if (b) {
        b.setAttribute('aria-pressed', 'false');
        b.querySelector('.reel-mute-icon').innerHTML = '&#128263;';
        b.querySelector('.reel-mute-text').textContent = t('soundOff');
      }
    });

    if (willUnmute) {
      targetVid.muted = false;
      targetVid.play().catch(() => {});
      muteBtn.setAttribute('aria-pressed', 'true');
      muteBtn.querySelector('.reel-mute-icon').innerHTML = '&#128266;';
      muteBtn.querySelector('.reel-mute-text').textContent = t('soundOn');
    }
    return;
  }

  // TikTok Reel Like & Next buttons
  const likeBtn = e.target.closest('[data-like-reel]');
  if (likeBtn) {
    likeBtn.classList.toggle('is-liked');
    return;
  }

  const nextReelBtn = e.target.closest('[data-next-reel]');
  if (nextReelBtn) {
    const targetIdx = Number(nextReelBtn.dataset.nextReel);
    const grid = document.getElementById('tiktokGrid');
    const targetCard = grid?.querySelector(`[data-reel-idx="${targetIdx}"]`);
    targetCard?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  // Cart Drawer People Also Buy + Add
  const upsellBtn = e.target.closest('[data-upsell-add]');
  if (upsellBtn) {
    const pid = upsellBtn.dataset.upsellAdd;
    addToCart(pid, 0);
    return;
  }

  // Proceed to Custom Checkout
  if (e.target.closest('[data-go-checkout]')) {
    closeCartDrawer();
    setView('checkout');
    return;
  }

  // Swatch switch
  const sw = e.target.closest('[data-swatch-product]');
  if (sw) {
    const pid = sw.dataset.swatchProduct;
    state.selectedVariants[pid] = Number(sw.dataset.swatchIdx);
    renderCatalogs();
    return;
  }

  // Inline Quick Size Pick (Sneakers)
  const sizePill = e.target.closest('[data-pick-size]');
  if (sizePill) {
    addToCart(sizePill.dataset.pickProduct, state.selectedVariants[sizePill.dataset.pickProduct] || 0, sizePill.dataset.pickSize);
    return;
  }

  if (e.target.closest('[data-close-size-drawer]')) {
    state.pickingSizeId = null;
    renderCatalogs();
    return;
  }

  // Wishlist toggle
  const wish = e.target.closest('[data-wish-id]');
  if (wish) {
    e.stopPropagation();
    const pid = wish.dataset.wishId;
    if (state.wishlist.has(pid)) state.wishlist.delete(pid);
    else state.wishlist.add(pid);
    renderCatalogs();
    return;
  }

  // Card CTA
  const atc = e.target.closest('[data-quick-atc]');
  if (atc && !atc.disabled) {
    const pid = atc.dataset.quickAtc;
    const prod = getProduct(pid);
    if (prod && prod.role === 'sneaker') {
      state.pickingSizeId = state.pickingSizeId === pid ? null : pid;
      renderCatalogs();
    } else {
      addToCart(pid, state.selectedVariants[pid] || 0);
    }
    return;
  }

  // Open PDP (excluding inline size drawer)
  const pdpTrigger = e.target.closest('[data-open-pdp]');
  if (pdpTrigger && !e.target.closest('.ayo-size-drawer')) {
    openPDP(pdpTrigger.dataset.openPdp);
    return;
  }

  const gridToggle = e.target.closest('[data-grid-cols]');
  if (gridToggle) {
    const grid = document.getElementById(gridToggle.dataset.targetGrid);
    grid.classList.toggle('is-single-col', gridToggle.dataset.gridCols === '1');
    gridToggle.parentElement.querySelectorAll('.grid-icon-btn').forEach((b) => b.classList.remove('is-active'));
    gridToggle.classList.add('is-active');
    return;
  }

  const scrollTrigger = e.target.closest('[data-scroll-target]');
  if (scrollTrigger) {
    e.preventDefault();
    document.querySelectorAll('.step-btn').forEach((b) => b.classList.remove('is-active'));
    if (scrollTrigger.classList.contains('step-btn')) scrollTrigger.classList.add('is-active');
    document.getElementById(scrollTrigger.dataset.scrollTarget)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }

  if (e.target.closest('[data-open-cart]')) {
    openCartDrawer();
    return;
  }
  if (e.target.closest('[data-close-cart]')) {
    closeCartDrawer();
    return;
  }

  const remJump = e.target.closest('[data-reminder-jump]');
  if (remJump) {
    closeCartDrawer();
    setView(state.view === 'offer' ? 'offer' : 'home');
    setTimeout(() => document.getElementById(remJump.dataset.reminderJump)?.scrollIntoView({ behavior: 'smooth' }), 100);
    return;
  }

  const cartJump = e.target.closest('[data-cart-jump]');
  if (cartJump) {
    setView('offer');
    setTimeout(() => document.getElementById(cartJump.dataset.cartJump)?.scrollIntoView({ behavior: 'smooth' }), 120);
    return;
  }

  const qtyBtn = e.target.closest('[data-qty-delta]');
  if (qtyBtn) {
    const [variantId, size] = qtyBtn.dataset.entryKey.split('__');
    const delta = Number(qtyBtn.dataset.qtyDelta);
    const idx = state.cart.findIndex((i) => i.variantId === variantId && i.size === size);
    if (idx >= 0) {
      state.cart[idx].qty += delta;
      if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
      renderCartAndBundleState();
    }
    return;
  }

  const removeBtn = e.target.closest('[data-remove-key]');
  if (removeBtn) {
    const [variantId, size] = removeBtn.dataset.removeKey.split('__');
    state.cart = state.cart.filter((i) => !(i.variantId === variantId && i.size === size));
    renderCartAndBundleState();
    return;
  }

  if (e.target.closest('[data-try-promo]')) {
    showToast(t('ruleDisclaimer'));
  }
});

// Checkout Location & Governorate Events
document.getElementById('detectLocationBtn').addEventListener('click', detectCustomerLocation);
document.getElementById('chkGov').addEventListener('change', (e) => {
  state.governorate = e.target.value;
  renderCheckoutView();
});

document.querySelectorAll('.pay-opt input').forEach((radio) => {
  radio.addEventListener('change', () => {
    document.querySelectorAll('.pay-opt').forEach((el) => el.classList.remove('is-selected'));
    radio.closest('.pay-opt').classList.add('is-selected');
  });
});

document.getElementById('checkoutForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const metrics = computeCartMetrics();
  const rate = DELIVERY_RATES[state.governorate] || DELIVERY_RATES.cairo;
  const total = metrics.finalTotal + (state.cart.length > 0 ? rate.fee : 0);
  const orderBox = document.getElementById('orderConfirmedBox');

  document.getElementById('checkoutForm').hidden = true;
  orderBox.hidden = false;
  orderBox.innerHTML = `
    <h2 style="margin:0 0 8px; color:var(--success);">&#10003; ${state.lang === 'ar' ? 'تم استلام طلبك بنجاح!' : 'Order Confirmed!'}</h2>
    <p style="margin:0 0 6px; font-weight:700;">${state.lang === 'ar' ? 'رقم الطلب:' : 'Order Reference:'} #AYO-8421</p>
    <p style="margin:0 0 14px; font-size:13.5px; color:var(--ink-soft);">
      ${state.lang === 'ar' ? rate.ar : rate.en} (${formatMoney(rate.fee)}) &bull; ${state.lang === 'ar' ? 'الإجمالي:' : 'Total:'} <strong>${formatMoney(total)}</strong>
    </p>
    <button type="button" class="checkout-btn" style="max-width:260px;" data-view-target="home">${t('continueShopping')}</button>
  `;
});

// Sort & Filters
document.getElementById('sneakersSortSelect').addEventListener('change', (e) => {
  state.sortSneakers = e.target.value;
  renderCatalogs();
});
document.getElementById('bagsSortSelect').addEventListener('change', (e) => {
  state.sortBags = e.target.value;
  renderCatalogs();
});

document.getElementById('bundleTrackerAction').addEventListener('click', () => {
  const metrics = computeCartMetrics();
  if (metrics.hasSneaker && metrics.hasBag) openCartDrawer();
  else if (metrics.hasSneaker) document.getElementById('bagsSection').scrollIntoView({ behavior: 'smooth' });
  else if (metrics.hasBag) document.getElementById('sneakersSection').scrollIntoView({ behavior: 'smooth' });
});

[document.getElementById('mbnWishlistBtn'), document.getElementById('headerWishBtn')].forEach((btn) => {
  btn.addEventListener('click', () => {
    state.onlyWishlistFilter = !state.onlyWishlistFilter;
    renderCatalogs();
  });
});

document.getElementById('langToggleBtn').addEventListener('click', () => {
  state.lang = state.lang === 'en' ? 'ar' : 'en';
  applyStaticTranslations();
  renderCartAndBundleState();
});

document.getElementById('copyAdsLinkBtn').addEventListener('click', () => {
  navigator.clipboard?.writeText('https://ayostoreegypt.com/pages/sneakers-bag-offer').catch(() => {});
  showToast('https://ayostoreegypt.com/pages/sneakers-bag-offer');
});
document.getElementById('pdpCloseBtn').addEventListener('click', closePDP);
document.getElementById('pdpModal').addEventListener('click', (e) => {
  if (e.target.id === 'pdpModal') closePDP();
});

// 5-day Countdown Ticker
let remainingSeconds = 4 * 86400 + 23 * 3600 + 59 * 60 + 42;
setInterval(() => {
  remainingSeconds = Math.max(0, remainingSeconds - 1);
  document.getElementById('cdDays').textContent = String(Math.floor(remainingSeconds / 86400)).padStart(2, '0');
  document.getElementById('cdHours').textContent = String(Math.floor((remainingSeconds % 86400) / 3600)).padStart(2, '0');
  document.getElementById('cdMins').textContent = String(Math.floor((remainingSeconds % 3600) / 60)).padStart(2, '0');
  document.getElementById('cdSecs').textContent = String(remainingSeconds % 60).padStart(2, '0');
}, 1000);

// Boot
applyStaticTranslations();
renderCartAndBundleState();
if (window.location.hash.includes('sneakers-bag-offer')) setView('offer');
else if (window.location.hash.includes('cart')) setView('cart');
else if (window.location.hash.includes('checkout')) setView('checkout');
