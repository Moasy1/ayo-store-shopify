// ==========================================================================
// AYO Store — New Year 2027 BOGO (Buy 1 Get 1 Free) Bilingual Storefront Engine
// ==========================================================================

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
    demoTitle: 'AYO Store • New Year 2027 BOGO',
    tabHome: 'Home Page',
    tabProduct: 'Product Page',
    tabAds: 'Ads Landing Page',
    tabCart: 'Cart',
    tabCheckout: 'Checkout',
    adsLinkLabel: 'Ads URL:',
    copyBtn: 'Copy',
    announcement: "✨ NEW YEAR'S 2027 OFFER • BUY 1 GET 1 FREE ON SNEAKERS & BAGS • AUTO-APPLIED IN CART",
    langSwitch: 'عربي',
    hdrTrackOrder: 'Track order',
    navLinkHome: 'Home',
    navLinkMatching: 'New Year BOGO',
    navLinkCategory: 'Category ▾',
    catMenuSneakers: 'Sneakers',
    catMenuKids: 'Kids',
    catMenuBags: 'Bags',
    catMenuSlippers: 'Slippers',
    catMenuWallets: 'Wallets',
    catMenuAccessories: 'Accessories',
    navLinkNewIn: 'New in',
    navLinkBudget: 'Shop by Budget ▾',
    budgetUnder3k: 'Under 3000 EGP',
    budget3to5k: '3000 to 5000 EGP',
    budget5to7k: '5000 to 7000 EGP',
    budgetAbove7k: 'Above 7000 EGP',
    navLinkBestSeller: 'Best Seller',
    navLinkMySize: 'My size',
    navLinkWhatsapp: 'WhatsApp',
    adsRouteLabel: 'Direct New Year Ads Page:',
    backToHome: 'View Full Home Page',
    urgency: "New Year's Event • Limited Time",
    nyKicker: 'BUY SNEAKERS & GET A BAG FREE',
    heroTitle: 'BUY SNEAKERS, GET A BAG FREE',
    heroSub: 'Pick any <strong>Sneakers</strong> &mdash; and get any <strong>Bag 100% FREE</strong> automatically at cart',
    slot1Eyebrow: '1st Pick • Sneakers',
    slot1Title: 'Choose Your Sneakers',
    slot1Sub: 'Browse Sneakers →',
    slot2Eyebrow: '2nd Pick • FREE Bag',
    slot2Title: 'Get Any Bag 100% FREE',
    slot2Sub: 'Browse Free Bags →',
    freeBadge: 'FREE',
    freeWord: 'FREE',
    miniStep1: '01. Sneakers',
    miniStep2: '02. Bags',
    reelsEyebrow: 'WATCH IN ACTION',
    reelsTitle: 'CAMPAIGN REELS',
    reelsDesc: 'Double-tap to like, tap sound to listen, or expand full-screen TikTok mode',
    expandTikTok: 'Full-Screen TikTok',
    exitTikTok: 'Exit Full-Screen',
    shareReel: 'Share',
    reelAudio1: 'Original Sound — AYO New Year Buy 1 Get 1 Free',
    reelAudio2: 'Original Sound — Pick Any 2 Styles, Pay For 1',
    reelAudio3: 'Original Sound — New Year Capsule Drop',
    soundOff: 'Sound Off',
    soundOn: 'Sound On',
    nextReel: 'Next',
    topReel: 'Top',
    reel1Tag: 'BUY 1 GET 1 FREE',
    reel2Tag: '2ND ITEM 0 EGP',
    reel3Tag: 'NEW YEAR DROP',
    swipeReelHint: 'Swipe up/down like TikTok • Double-tap to heart • Tap product tag to shop',
    col1Step: 'STEP 01 • SNEAKERS',
    col1Title: 'SNEAKERS COLLECTION',
    col1Desc: 'Pick any sneakers — and unlock any Bag below 100% FREE in cart',
    col2Step: 'STEP 02 • FREE BAGS',
    col2Title: 'BAGS COLLECTION',
    col2Desc: 'Add any bag with your sneakers — it becomes <strong>100% FREE (LE 0.00)</strong> automatically',
    filterLabel: 'Filter',
    sortFeatured: 'Sort',
    sortLow: 'Price: Low to High',
    sortHigh: 'Price: High to Low',
    shopByCat: 'CURATED BY AYO',
    brandsTitle: 'FEATURED BRANDS AT AYO',
    catSneakers: 'Court Sneakers',
    catCrossbody: 'Crossbody Bags',
    catMini: 'Mini Baguettes',
    catDaily: 'Daily Essentials',
    cartPageTitle: 'YOUR SHOPPING BAG',
    continueShopping: '← Continue Shopping',
    navHome: 'HOME',
    navOffer: 'BOGO',
    navProduct: 'PRODUCT',
    navCheckout: 'CHECKOUT',
    navCart: 'BAG',
    drawerTitle: 'YOUR BAG',
    fullCartBtn: 'Full Cart',
    chooseSizeBtn: 'Choose Size & Add',
    addToCartBtn: 'Add To Cart',
    claimFreeBtn: 'Claim FREE (LE 0.00)',
    buyNowBtn: 'Buy it now',
    soldOutBtn: 'Sold Out',
    selectSizePrompt: 'Select EU Size:',
    chooseYourSize: 'Choose your size',
    tapYourSize: 'Tap your size',
    sizeGuideBtn: 'Not sure? Size guide ›',
    sizeGuideTitle: 'EU Footwear Size Guide',
    completeBundleTitle: 'ADD A BAG TO GET IT 100% FREE',
    bogoTagEligible: 'Sneakers → Free Bag',
    bogoTagBagEligible: 'FREE with Sneakers',
    bogoFreeWithPick: 'FREE (LE 0.00) with your Sneakers!',
    bogoHigherHint: 'Add Sneakers to get this FREE!',
    peopleAlsoBuy: 'People Also Buy',
    quickAddBtn: '+ Add',
    quickClaimFree: '+ Claim FREE',
    offWord: 'OFF',
    saveWord: 'Save',
    wasWord: 'Was',
    nowWord: 'now',
    sellingFast: 'Selling fast',
    orderWhatsapp: 'Order on WhatsApp',
    reminderNeedBagTitle: '🎁 You’re 1 bag away from getting it FREE!',
    reminderNeedBagSub: 'Pick any Bag from the Bags Collection — it becomes 100% FREE (LE 0.00) automatically.',
    reminderNeedBagCta: 'Choose Your FREE Bag',
    reminderNeedSneakerTitle: '👟 Add Sneakers to get your Bag 100% FREE!',
    reminderNeedSneakerSub: 'Pair your bag with any Sneakers and the bag price drops to LE 0.00 automatically.',
    reminderNeedSneakerCta: 'Choose Your Sneakers',
    reminderUnlockedTitle: "✨ New Year's Offer Unlocked! Your Bag is FREE",
    reminderUnlockedSub: '100% OFF your Bag applied automatically — once per order, no code needed.',
    reminderEmptyTitle: "✨ New Year's Offer: Buy Sneakers, Get a Bag FREE",
    reminderEmptySub: 'Add any Sneakers + any Bag to get the Bag 100% FREE automatically.',
    emptyCart: 'Your bag is empty. Pick your Sneakers first to unlock a FREE Bag!',
    subtotalLabel: 'Subtotal (Before Offer)',
    discountLabel: "New Year's Offer (FREE Bag)",
    deliveryLabel: 'Delivery Fee',
    totalLabel: 'Total (After Offer)',
    orderTotalLabel: 'Final Order Total',
    ruleDisclaimer: 'Buy Sneakers + Get 1 Bag FREE • Once per order • No code needed',
    promoPlaceholder: 'Promo code (disabled during offer)',
    applyBtn: 'Apply',
    checkoutBtn: 'Proceed to Checkout',
    removeBtn: 'Remove',
    sizeWord: 'Size',
    colorWord: 'Color',
    trackerIdle: "New Year's Offer: Buy <strong>Sneakers</strong> &mdash; get any <strong>Bag 100% FREE</strong>",
    trackerUnlocked: "<strong>Offer Unlocked!</strong> Your Bag is 100% FREE",
    trackerBtnCart: 'Review FREE Bag',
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
    placeOrderBtn: 'Confirm Order',
    trustCod: 'Pay on delivery',
    trustExchange: 'Easy exchange',
    trustQuality: 'Premium Quality',
    marqueeTry: 'Try Before You Pay',
    marqueeExchange: 'Easy Exchange',
    marqueePhotos: 'Real Product Photos',
    footerTagline: 'Shoes, bags & slippers',
    footerWaCta: 'Chat on WhatsApp',
    footerShopTitle: 'Shop',
    footerNewIn: 'New in',
    footerShoes: 'Shoes',
    footerBags: 'Bags',
    footerSlippers: 'Slippers',
    footerOffers: 'Offers',
    footerHelpTitle: 'Help',
    footerContact: 'Contact us',
    footerShipping: 'Shipping policy',
    footerRefund: 'Refund policy',
    footerPrivacy: 'Privacy policy',
    footerAbout: 'About us',
    footerDropTitle: 'Get new drops first',
    footerJoinBtn: 'Join',
    footerCopyright: '© 2026 AYO Store Egypt • All rights reserved'
  },
  ar: {
    demoTitle: 'AYO Store • عرض رأس السنة ٢٠٢٧',
    tabHome: 'الرئيسية',
    tabProduct: 'صفحة المنتج',
    tabAds: 'صفحة الإعلان',
    tabCart: 'السلة',
    tabCheckout: 'الدفع',
    adsLinkLabel: 'رابط الإعلان:',
    copyBtn: 'نسخ',
    announcement: '✨ عرض رأس السنة ٢٠٢٧ • اشتري قطعة واحصلي على الثانية مجاناً على السنيكرز والشنط • يطبق تلقائياً',
    langSwitch: 'English',
    hdrTrackOrder: 'تتبّعي طلبك',
    navLinkHome: 'الرئيسية',
    navLinkMatching: 'عرض رأس السنة',
    navLinkCategory: 'الأقسام ▾',
    catMenuSneakers: 'سنيكرز',
    catMenuKids: 'أطفال',
    catMenuBags: 'شنط',
    catMenuSlippers: 'سليبر',
    catMenuWallets: 'محافظ',
    catMenuAccessories: 'إكسسوارات',
    navLinkNewIn: 'وصل جديد',
    navLinkBudget: 'تسوقي حسب الميزانية ▾',
    budgetUnder3k: 'أقل من ٣٬٠٠٠ ج.م',
    budget3to5k: 'من ٣٬٠٠٠ إلى ٥٬٠٠٠ ج.م',
    budget5to7k: 'من ٥٬٠٠٠ إلى ٧٬٠٠٠ ج.م',
    budgetAbove7k: 'أكثر من ٧٬٠٠٠ ج.م',
    navLinkBestSeller: 'الأكثر مبيعاً',
    navLinkMySize: 'مقاسي',
    navLinkWhatsapp: 'واتساب',
    adsRouteLabel: 'رابط إعلان رأس السنة المباشر:',
    backToHome: 'عرض الصفحة الرئيسية',
    urgency: 'عرض رأس السنة • لفترة محدودة',
    nyKicker: 'اشتري سنيكرز واحصلي على شنطة مجاناً',
    heroTitle: 'اشتري سنيكرز والشنطة مجاناً',
    heroSub: 'اختاري أي <strong>سنيكرز</strong> &mdash; واحصلي على أي <strong>شنطة مجاناً ١٠٠٪</strong> تلقائياً في السلة',
    slot1Eyebrow: 'الخطوة ١ • السنيكرز',
    slot1Title: 'اختاري السنيكرز',
    slot1Sub: 'تصفحي السنيكرز ←',
    slot2Eyebrow: 'الخطوة ٢ • الشنطة مجاناً',
    slot2Title: 'احصلي على أي شنطة مجاناً',
    slot2Sub: 'تصفحي الشنط ←',
    freeBadge: 'مجاناً',
    freeWord: 'مجاناً',
    miniStep1: '٠١. السنيكرز',
    miniStep2: '٠٢. الشنط',
    reelsEyebrow: 'شاهدي العرض بالفيديو',
    reelsTitle: 'فيديوهات الحملة',
    reelsDesc: 'اضغطي مرتين للإعجاب أو شغّلي الصوت أو افتحي وضع تيك توك الكامل',
    expandTikTok: 'وضع تيك توك الكامل',
    exitTikTok: 'إغلاق الشاشة الكاملة',
    shareReel: 'مشاركة',
    reelAudio1: 'الصوت الأصلي — عرض رأس السنة قطعة والثانية مجاناً',
    reelAudio2: 'الصوت الأصلي — اختاري قطعتين وادفعي ثمن واحدة',
    reelAudio3: 'الصوت الأصلي — تشكيلة رأس السنة',
    soundOff: 'تشغيل الصوت',
    soundOn: 'كتم الصوت',
    nextReel: 'التالي',
    topReel: 'الأول',
    reel1Tag: 'قطعة والثانية مجاناً',
    reel2Tag: 'الثانية بـ ٠ جنيه',
    reel3Tag: 'عرض رأس السنة',
    swipeReelHint: 'اسحبي لأعلى/أسفل مثل تيك توك • اضغطي مرتين للإعجاب',
    col1Step: 'الخطوة ٠١ • السنيكرز',
    col1Title: 'كولكشن السنيكرز',
    col1Desc: 'اختاري أي سنيكرز — واحصلي على أي شنطة مجاناً ١٠٠٪ في السلة',
    col2Step: 'الخطوة ٠٢ • الشنط المجانية',
    col2Title: 'كولكشن الشنط',
    col2Desc: 'أضيفي أي شنطة مع السنيكرز لتصبح <strong>مجاناً ١٠٠٪ (٠ ج.م)</strong> تلقائياً',
    filterLabel: 'تصفية',
    sortFeatured: 'ترتيب',
    sortLow: 'السعر: من الأقل للأعلى',
    sortHigh: 'السعر: من الأعلى للأقل',
    shopByCat: 'اختيارات AYO',
    brandsTitle: 'أشهر البراندات في AYO',
    catSneakers: 'سنيكرز يومية',
    catCrossbody: 'شنط كروس بودي',
    catMini: 'ميني باجيت',
    catDaily: 'إطلالات يومية',
    cartPageTitle: 'سلة التسوق',
    continueShopping: 'العودة للتسوق →',
    navHome: 'الرئيسية',
    navOffer: 'العرض',
    navProduct: 'المنتج',
    navCheckout: 'الدفع',
    navCart: 'السلة',
    drawerTitle: 'سلة التسوق',
    fullCartBtn: 'عرض السلة',
    chooseSizeBtn: 'اختاري المقاس',
    addToCartBtn: 'أضيفي للسلة',
    claimFreeBtn: 'احصلي عليها مجاناً (٠ ج.م)',
    buyNowBtn: 'اشتري دلوقتي',
    soldOutBtn: 'غير متوفر',
    selectSizePrompt: 'اختاري المقاس:',
    chooseYourSize: 'اختاري مقاسك',
    tapYourSize: 'اضغطي على المقاس',
    sizeGuideBtn: 'غير متأكدة؟ دليل المقاسات ‹',
    sizeGuideTitle: 'دليل مقاسات الأحذية (EU)',
    completeBundleTitle: 'أضيفي شنطة واحصلي عليها مجاناً ١٠٠٪',
    bogoTagEligible: 'سنيكرز ← شنطة مجاناً',
    bogoTagBagEligible: 'مجاناً مع السنيكرز',
    bogoFreeWithPick: 'مجاناً (٠ ج.م) مع السنيكرز!',
    bogoHigherHint: 'أضيفي سنيكرز لتصبح مجاناً!',
    peopleAlsoBuy: 'يشتري العملاء أيضاً',
    quickAddBtn: '+ أضيفي',
    quickClaimFree: '+ مجاناً',
    offWord: 'خصم',
    saveWord: 'وفري',
    wasWord: 'كان',
    nowWord: 'الآن',
    sellingFast: 'يباع بسرعة',
    orderWhatsapp: 'اطلبي واتساب',
    reminderNeedBagTitle: '🎁 باقي لك شنطة واحدة وتحصلي عليها مجاناً!',
    reminderNeedBagSub: 'اختاري أي شنطة من كولكشن الشنط لتصبح مجاناً ١٠٠٪ (٠ ج.م) تلقائياً.',
    reminderNeedBagCta: 'اختاري الشنطة المجانية',
    reminderNeedSneakerTitle: '👟 أضيفي سنيكرز لتحصلي على الشنطة مجاناً!',
    reminderNeedSneakerSub: 'أضيفي أي سنيكرز مع الشنطة ليصبح سعر الشنطة ٠ ج.م تلقائياً.',
    reminderNeedSneakerCta: 'اختاري السنيكرز',
    reminderUnlockedTitle: '✨ تم تفعيل عرض رأس السنة! الشنطة مجاناً',
    reminderUnlockedSub: 'خصم ١٠٠٪ على الشنطة مطبق تلقائياً — مرة واحدة لكل أوردر وبدون كود.',
    reminderEmptyTitle: '✨ عرض رأس السنة: اشتري سنيكرز والشنطة مجاناً',
    reminderEmptySub: 'أضيفي سنيكرز + شنطة لتحصلي على الشنطة مجاناً ١٠٠٪ تلقائياً.',
    emptyCart: 'السلة فارغة حالياً. اختاري السنيكرز أولاً لتفتحي الشنطة المجانية!',
    subtotalLabel: 'الإجمالي قبل العرض',
    discountLabel: 'عرض رأس السنة (الشنطة مجاناً)',
    deliveryLabel: 'مصاريف الشحن',
    totalLabel: 'الإجمالي بعد العرض',
    orderTotalLabel: 'الإجمالي النهائي للطلب',
    ruleDisclaimer: 'اشتري سنيكرز + شنطة مجاناً • مرة واحدة لكل أوردر • بدون كود',
    promoPlaceholder: 'كود الخصم (غير متاح مع العرض)',
    applyBtn: 'تطبيق',
    checkoutBtn: 'إتمام الطلب',
    removeBtn: 'حذف',
    sizeWord: 'مقاس',
    colorWord: 'اللون',
    trackerIdle: 'عرض رأس السنة: اشتري <strong>سنيكرز</strong> &mdash; واحصلي على <strong>شنطة مجاناً ١٠٠٪</strong>',
    trackerUnlocked: '<strong>تم تفعيل العرض!</strong> الشنطة مجاناً ١٠٠٪',
    trackerBtnCart: 'مراجعة الشنطة المجانية',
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
    placeOrderBtn: 'تأكيد الطلب',
    trustCod: 'الدفع عند الاستلام',
    trustExchange: 'استبدال سهل',
    trustQuality: 'جودة عالية',
    marqueeTry: 'جرّبي قبل الدفع',
    marqueeExchange: 'استبدال سهل',
    marqueePhotos: 'صور حقيقية للمنتج',
    footerTagline: 'أحذية وشنط وسليبر',
    footerWaCta: 'كلمينا واتساب',
    footerShopTitle: 'تسوقي',
    footerNewIn: 'وصل جديد',
    footerShoes: 'أحذية',
    footerBags: 'شنط',
    footerSlippers: 'سليبر',
    footerOffers: 'عروض',
    footerHelpTitle: 'المساعدة',
    footerContact: 'كلمينا',
    footerShipping: 'سياسة الشحن',
    footerRefund: 'سياسة الاسترجاع',
    footerPrivacy: 'الخصوصية',
    footerAbout: 'عن AYO',
    footerDropTitle: 'اعرفي الجديد أول بأول',
    footerJoinBtn: 'اشتراك',
    footerCopyright: '© 2026 AYO Store Egypt • كل الحقوق محفوظة'
  }
};

const PRODUCTS = [
  {
    id: 'snk-court-01',
    role: 'sneaker',
    title: { en: 'The AYO Court 01-2401', ar: 'سنيكرز AYO كورت 01-2401' },
    price: 2850,
    compareAtPrice: 4200,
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
    compareAtPrice: 4500,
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
  activeProductId: 'snk-court-01',
  pdpSize: '38',
  pdpQty: 1,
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

// ---------- Save Ribbon HTML ----------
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

// ---------- New Year BOGO Engine (Buy Sneakers, Get a Bag 100% FREE — Once Per Order) ----------
function computeCartMetrics() {
  let rawSubtotal = 0;
  let totalQty = 0;
  const sneakerUnits = [];
  const bagUnits = [];

  state.cart.forEach((entry) => {
    const prod = getProduct(entry.productId);
    if (!prod) return;
    rawSubtotal += prod.price * entry.qty;
    totalQty += entry.qty;
    for (let q = 0; q < entry.qty; q += 1) {
      const unit = { entry, prod, price: prod.price };
      if (prod.role === 'sneaker') sneakerUnits.push(unit);
      else if (prod.role === 'bag') bagUnits.push(unit);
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
  const discountAmount = freeUnit ? freeUnit.price : 0;
  const freeVariantKey = freeUnit ? `${freeUnit.entry.variantId}__${freeUnit.entry.size}` : null;

  return {
    totalQty,
    rawSubtotal,
    hasSneaker,
    hasBag,
    bogoUnlocked,
    needBag,
    needSneaker,
    paidUnit,
    freeUnit,
    pendingBagUnit,
    freeVariantKey,
    discountAmount,
    finalTotal: Math.max(0, rawSubtotal - discountAmount)
  };
}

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

  document.querySelectorAll('.reel-mute-btn').forEach((btn) => {
    const on = btn.getAttribute('aria-pressed') === 'true';
    btn.querySelector('.reel-mute-text').textContent = on ? t('soundOn') : t('soundOff');
  });
}

// ---------- Live 2-Slot BOGO Pair Builder Dock ----------
function renderBogoBuilderDock(metrics) {
  const s1Btn = document.getElementById('bogoSlot1Btn');
  const s1Media = document.getElementById('bogoSlot1Media');
  const s1Eyebrow = document.getElementById('bogoSlot1Eyebrow');
  const s1Title = document.getElementById('bogoSlot1Title');
  const s1Sub = document.getElementById('bogoSlot1Sub');

  const s2Btn = document.getElementById('bogoSlot2Btn');
  const s2Media = document.getElementById('bogoSlot2Media');
  const s2Eyebrow = document.getElementById('bogoSlot2Eyebrow');
  const s2Title = document.getElementById('bogoSlot2Title');
  const s2Sub = document.getElementById('bogoSlot2Sub');
  const freePill = document.getElementById('bogoFreePill');

  if (metrics.paidUnit) {
    const v1 = metrics.paidUnit.prod.variants.find((v) => v.id === metrics.paidUnit.entry.variantId) || metrics.paidUnit.prod.variants[0];
    s1Btn.classList.add('is-filled');
    s1Media.innerHTML = `<img src="${v1.img}" alt="${metrics.paidUnit.prod.title[state.lang]}" />`;
    s1Eyebrow.textContent = `✓ ${t('slot1Eyebrow')}`;
    s1Title.textContent = metrics.paidUnit.prod.title[state.lang];
    s1Sub.textContent = formatMoney(metrics.paidUnit.price);
  } else {
    s1Btn.classList.remove('is-filled');
    s1Media.innerHTML = `<span class="bogo-slot__num">01</span>`;
    s1Eyebrow.textContent = t('slot1Eyebrow');
    s1Title.textContent = metrics.needSneaker ? t('reminderNeedSneakerCta') : t('slot1Title');
    s1Sub.textContent = t('slot1Sub');
  }

  s2Btn.classList.remove('is-filled', 'is-next-prompt');
  if (metrics.freeUnit) {
    const v2 = metrics.freeUnit.prod.variants.find((v) => v.id === metrics.freeUnit.entry.variantId) || metrics.freeUnit.prod.variants[0];
    s2Btn.classList.add('is-filled');
    s2Media.innerHTML = `<img src="${v2.img}" alt="${metrics.freeUnit.prod.title[state.lang]}" />`;
    s2Eyebrow.textContent = `✓ ${t('slot2Eyebrow')}`;
    s2Title.textContent = metrics.freeUnit.prod.title[state.lang];
    s2Sub.innerHTML = `<span class="price-strike">${formatMoney(metrics.freeUnit.price)}</span> <strong style="color:var(--success);">${formatMoney(0)}</strong>`;
    freePill.textContent = `100% ${t('freeWord')}`;
  } else if (metrics.pendingBagUnit) {
    const v2 = metrics.pendingBagUnit.prod.variants.find((v) => v.id === metrics.pendingBagUnit.entry.variantId) || metrics.pendingBagUnit.prod.variants[0];
    s2Media.innerHTML = `<img src="${v2.img}" alt="${metrics.pendingBagUnit.prod.title[state.lang]}" />`;
    s2Eyebrow.textContent = t('slot2Eyebrow');
    s2Title.textContent = metrics.pendingBagUnit.prod.title[state.lang];
    s2Sub.textContent = t('reminderNeedSneakerCta');
    freePill.textContent = t('freeBadge');
  } else {
    if (metrics.needBag) s2Btn.classList.add('is-next-prompt');
    s2Media.innerHTML = `<span class="bogo-slot__num">02</span>`;
    s2Eyebrow.textContent = t('slot2Eyebrow');
    s2Title.textContent = metrics.needBag ? t('reminderNeedBagCta') : t('slot2Title');
    s2Sub.textContent = t('slot2Sub');
    freePill.textContent = t('freeBadge');
  }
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
  const isPickingSize = state.pickingSizeId === product.id;

  // Dynamic BOGO highlight: when Sneakers are in cart, every Bag flips to FREE (LE 0.00)!
  const isFreeCandidate = metrics.needBag && product.role === 'bag';
  const isHigherCandidate = metrics.needSneaker && product.role === 'bag';
  const defaultTag = product.role === 'bag' ? t('bogoTagBagEligible') : t('bogoTagEligible');
  const pctBadge = product.compareAtPrice > product.price
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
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
          isFreeCandidate
            ? `<span class="save-pill-badge is-free">${t('freeBadge')}</span>`
            : pctBadge > 0
            ? `<span class="save-pill-badge">-${pctBadge}%</span>`
            : `<span class="ayo-card__tag">${defaultTag}</span>`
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
            isFreeCandidate
              ? `<span class="ayo-card__price--strike">${formatMoney(product.price)}</span>
                 <span class="ayo-card__price--unlocked">${formatMoney(0)} (${t('freeWord')})</span>`
              : `<p class="ayo-card__price">${formatMoney(product.price)}</p>
                 <span class="ayo-card__price--strike">${formatMoney(product.compareAtPrice)}</span>`
          }
        </div>

        <span class="ayo-card__offer-hint">
          ${
            isFreeCandidate
              ? `<strong>${t('bogoFreeWithPick')}</strong>`
              : isHigherCandidate
              ? `<strong>${t('bogoHigherHint')}</strong>`
              : defaultTag
          }
        </span>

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
          ${
            !activeVar.available
              ? t('soldOutBtn')
              : product.role === 'sneaker'
              ? t('chooseSizeBtn')
              : isFreeCandidate
              ? t('claimFreeBtn')
              : t('addToCartBtn')
          }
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

// ---------- Dedicated Full Product Page (PDP) ----------
function renderProductPage() {
  const prod = getProduct(state.activeProductId) || PRODUCTS[0];
  const varIdx = state.selectedVariants[prod.id] || 0;
  const activeVar = prod.variants[varIdx] || prod.variants[0];
  if (!prod.sizes.includes(state.pdpSize)) state.pdpSize = prod.sizes[0];

  const metrics = computeCartMetrics();
  const isFree = metrics.needBag && prod.role === 'bag';
  const displayPrice = isFree ? 0 : prod.price;
  const displayCompare = isFree ? prod.price : prod.compareAtPrice;
  const pct = displayCompare > displayPrice ? Math.round(((displayCompare - displayPrice) / displayCompare) * 100) : 0;
  const isSaved = state.wishlist.has(prod.id);

  const complementary = PRODUCTS.filter((p) => p.id !== prod.id).slice(0, 4);
  const waMessage = encodeURIComponent(`Hi AYO Store, I'd like to order ${prod.title.en} (${activeVar.color.en}, Size ${state.pdpSize}) — New Year BOGO`);

  document.getElementById('productPageContainer').innerHTML = `
    <div class="pdp-breadcrumb">
      <button type="button" data-view-target="home">${t('navLinkHome')}</button>
      <span>/</span>
      <button type="button" data-pdp-cat-jump="${prod.role === 'sneaker' ? 'sneakersSection' : 'bagsSection'}">
        ${prod.role === 'sneaker' ? t('catMenuSneakers') : t('catMenuBags')}
      </button>
      <span>/</span>
      <span>${prod.title[state.lang]}</span>
    </div>

    <div class="pdp-full-grid">
      <div class="pdp-gallery">
        <div class="pdp-gallery__main">
          ${isFree ? `<span class="save-pill-badge is-free">${t('freeBadge')}</span>` : pct > 0 ? `<span class="save-pill-badge">-${pct}%</span>` : ''}
          <div class="pdp-gallery__tools">
            <button type="button" class="ayo-card__wish ${isSaved ? 'is-saved' : ''}" style="position:static;" data-wish-id="${prod.id}" aria-label="Wishlist">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </button>
          </div>

          <button type="button" class="pdp-gallery__arrow is-prev" data-pdp-step="-1" aria-label="Previous image">&lsaquo;</button>
          <img src="${activeVar.img}" alt="${prod.title[state.lang]}" />
          <button type="button" class="pdp-gallery__arrow is-next" data-pdp-step="1" aria-label="Next image">&rsaquo;</button>
        </div>

        <div class="pdp-gallery__thumbs">
          ${prod.variants
            .map(
              (v, idx) => `
            <button
              type="button"
              class="swatch-thumb ${idx === varIdx ? 'is-active' : ''}"
              style="width:58px; height:60px;"
              data-pdp-var="${idx}"
            >
              <img src="${v.img}" alt="${v.color[state.lang]}" />
            </button>`
            )
            .join('')}
        </div>
      </div>

      <div>
        <h1 class="pdp-title">${prod.title[state.lang]}</h1>
        <div class="pdp-brand-line">AYO Store &bull; ${t('bogoTagEligible')} &bull; ${varIdx + 1} / ${prod.variants.length}</div>

        <div style="display:flex; align-items:baseline; gap:10px; margin:8px 0 4px;">
          <div class="pdp-price" style="margin:0;">${isFree ? `${formatMoney(0)} (${t('freeWord')})` : formatMoney(displayPrice)}</div>
          ${displayCompare > displayPrice ? `<span class="price-strike" style="font-size:15px;">${formatMoney(displayCompare)}</span>` : ''}
        </div>

        ${buildSaveRibbonHTML(displayPrice, displayCompare)}

        <div class="pdp-label">${t('colorWord')}: <strong>${activeVar.color[state.lang]}</strong></div>
        <div class="ayo-card__swatches" style="margin-bottom:16px;">
          ${prod.variants
            .map(
              (v, i) => `
            <button type="button" class="swatch-thumb ${i === varIdx ? 'is-active' : ''} ${!v.available ? 'is-oos' : ''}" data-pdp-var="${i}">
              <img src="${v.img}" alt="${v.color[state.lang]}" />
            </button>`
            )
            .join('')}
        </div>

        <div style="display:flex; align-items:baseline; justify-content:space-between; margin-bottom:4px;">
          <div>
            <strong style="font-size:13.5px;">${t('chooseYourSize')}</strong>
            <div style="font-size:11.5px; color:var(--muted);">${t('tapYourSize')}</div>
          </div>
          <span class="pdp-selling-fast" style="margin:0;">${t('sellingFast')}</span>
        </div>

        <div class="pdp-sizes" style="margin-top:8px; margin-bottom:8px;">
          ${prod.sizes
            .map(
              (s) => `
            <button type="button" class="size-box ${s === state.pdpSize ? 'is-active' : ''}" data-pdp-size="${s}">${s}</button>`
            )
            .join('')}
        </div>

        <button type="button" class="size-guide-link" id="openSizeGuideFromPdp">${t('sizeGuideBtn')}</button>

        <div class="pdp-action-row">
          <div class="pdp-qty-box">
            <button type="button" data-pdp-qty="-1">-</button>
            <span>${state.pdpQty}</span>
            <button type="button" data-pdp-qty="1">+</button>
          </div>
          <button type="button" class="checkout-btn" style="flex:1;" id="pdpAddBtn" ${!activeVar.available ? 'disabled' : ''}>
            ${!activeVar.available ? t('soldOutBtn') : isFree ? t('claimFreeBtn') : t('addToCartBtn')}
          </button>
        </div>

        <button type="button" class="pdp-buy-now" id="pdpBuyNowBtn" ${!activeVar.available ? 'disabled' : ''}>
          ${t('buyNowBtn')}
        </button>

        <a
          href="https://wa.me/201080660169?text=${waMessage}"
          target="_blank"
          rel="noopener"
          class="pdp-wa-btn"
          style="text-decoration:none;"
        >
          <span>&#128172;</span>
          <span>${t('orderWhatsapp')}</span>
        </a>
      </div>
    </div>

    <div class="pdp-bundle-strip">
      <h2 class="collection-header__title" style="text-align:center; margin-bottom:16px; font-size:19px;">
        ${t('completeBundleTitle')}
      </h2>
      <div class="ayo-grid">
        ${complementary.map((p) => renderCardHTML(p, metrics)).join('')}
      </div>
    </div>
  `;
}

// ---------- Cart Reminder + People Also Buy Upsells + Summary ----------
function buildReminderHTML(metrics, inDrawer) {
  const goAction = (targetId) =>
    inDrawer ? `data-reminder-jump="${targetId}"` : `data-cart-jump="${targetId}"`;

  return `
    <div class="drawer-offer-progress ${metrics.bogoUnlocked ? 'is-unlocked' : ''}">
      <div class="drawer-offer-progress__steps">
        <span class="drawer-dp-step ${metrics.hasSneaker ? 'is-done' : ''}">
          <span class="drawer-dp-dot">1</span> ${t('miniStep1')}
        </span>
        <span class="drawer-dp-arrow">+</span>
        <span class="drawer-dp-step ${metrics.bogoUnlocked ? 'is-done' : ''}">
          <span class="drawer-dp-dot">2</span> ${t('freeWord')} ${t('catMenuBags')}
        </span>
      </div>
      <div class="drawer-offer-progress__track">
        <div class="drawer-offer-progress__fill" style="width:${metrics.bogoUnlocked ? '100%' : metrics.hasSneaker || metrics.hasBag ? '55%' : '8%'}"></div>
      </div>
      <div class="drawer-offer-progress__msg">
        ${
          metrics.bogoUnlocked
            ? `${t('reminderUnlockedTitle')} (${formatMoney(metrics.discountAmount)} ${t('saveWord')})`
            : metrics.needBag
            ? t('reminderNeedBagTitle')
            : metrics.needSneaker
            ? t('reminderNeedSneakerTitle')
            : t('reminderEmptyTitle')
        }
      </div>
    </div>`;
}

function buildReminderHTML(metrics, inDrawer) {
  const goAction = (targetId) =>
    inDrawer ? `data-reminder-jump="${targetId}"` : `data-cart-jump="${targetId}"`;

  const progressBanner = inDrawer ? buildDrawerProgressHTML(metrics) : '';

  if (metrics.needBag) {
    return `${progressBanner}
      <div class="reminder-box">
        <div class="reminder-box__title">${t('reminderNeedBagTitle')}</div>
        <div class="reminder-box__sub">${t('reminderNeedBagSub')}</div>
        <button type="button" class="reminder-box__btn" ${goAction('bagsSection')}>${t('reminderNeedBagCta')}</button>
      </div>`;
  }

  if (metrics.needSneaker) {
    return `${progressBanner}
      <div class="reminder-box">
        <div class="reminder-box__title">${t('reminderNeedSneakerTitle')}</div>
        <div class="reminder-box__sub">${t('reminderNeedSneakerSub')}</div>
        <button type="button" class="reminder-box__btn" ${goAction('sneakersSection')}>${t('reminderNeedSneakerCta')}</button>
      </div>`;
  }

  if (metrics.bogoUnlocked) {
    return `${progressBanner}
      <div class="reminder-box is-unlocked">
        <div class="reminder-box__title">${t('reminderUnlockedTitle')}</div>
        <div class="reminder-box__sub">${t('reminderUnlockedSub')}</div>
      </div>`;
  }

  return `${progressBanner}
    <div class="reminder-box">
      <div class="reminder-box__title">${t('reminderEmptyTitle')}</div>
      <div class="reminder-box__sub">${t('reminderEmptySub')}</div>
    </div>`;
}

function buildPeopleAlsoBuyHTML(metrics) {
  const inCartProductIds = new Set(state.cart.map((c) => c.productId));
  const candidates = PRODUCTS.filter((p) => !inCartProductIds.has(p.id));

  if (metrics.needBag) {
    candidates.sort((a, b) => (a.role === 'bag' ? 0 : 1) - (b.role === 'bag' ? 0 : 1) || b.price - a.price);
  } else if (metrics.needSneaker) {
    candidates.sort((a, b) => (a.role === 'sneaker' ? 0 : 1) - (b.role === 'sneaker' ? 0 : 1) || a.price - b.price);
  }

  const picks = candidates.slice(0, 4);
  if (picks.length === 0) return '';

  const railHeading = metrics.needBag
    ? t('reminderNeedBagCta')
    : metrics.needSneaker
    ? t('reminderNeedSneakerCta')
    : t('peopleAlsoBuy');

  return `
    <div class="upsell-section">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">
        <h3 class="upsell-title" style="margin:0;">${railHeading}</h3>
        ${metrics.needBag ? `<span style="font-size:10px;font-weight:800;color:var(--success);text-transform:uppercase;">LE 0.00 ${t('freeWord')}</span>` : ''}
      </div>
      <div class="upsell-rail">
        ${picks
          .map((p) => {
            const v = p.variants[0];
            const isFree = metrics.needBag && p.role === 'bag';
            return `
              <div class="upsell-card ${isFree ? 'is-free-claim' : ''}">
                <img src="${v.img}" alt="${p.title[state.lang]}" class="upsell-card__img" />
                <div class="upsell-card__name">${p.title[state.lang]}</div>
                <div class="upsell-card__price" style="${isFree ? 'color:var(--success);' : ''}">
                  ${isFree ? `${formatMoney(0)} (${t('freeWord')})` : formatMoney(p.price)}
                  ${isFree ? `<span class="price-strike" style="font-size:10px;">${formatMoney(p.price)}</span>` : ''}
                </div>
                <button type="button" class="upsell-card__btn" data-upsell-add="${p.id}">
                  ${isFree ? t('quickClaimFree') : t('quickAddBtn')}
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
      const entryKey = `${entry.variantId}__${entry.size}`;
      let isFreeLine = false;
      let lineAfter = lineBefore;

      if (!discountShown && metrics.discountAmount > 0 && entryKey === metrics.freeVariantKey) {
        isFreeLine = true;
        discountShown = true;
        lineAfter = Math.max(0, lineBefore - metrics.discountAmount);
      }

      return `
        <div class="cart-item ${isFreeLine ? 'is-free-item' : ''}">
          <img src="${variant.img}" alt="${prod.title[state.lang]}" class="cart-item__img" />
          <div class="cart-item__info">
            ${isFreeLine ? `<span class="ayo-free-item-pill">🎁 ${t('freeWord')} OFFER BAG</span>` : ''}
            <div class="cart-item__title">${prod.title[state.lang]}</div>
            <div class="cart-item__meta">${variant.color[state.lang]} &bull; ${t('sizeWord')} ${entry.size}</div>
            <div class="cart-item__pricing">
              ${
                isFreeLine
                  ? `<span class="price-strike">${formatMoney(lineBefore)}</span>
                     <span class="price-current" style="color:var(--success);">${formatMoney(lineAfter)}</span>
                     <span class="price-auto-tag">${entry.qty === 1 ? t('freeWord') : `-${formatMoney(metrics.discountAmount)}`}</span>`
                  : `<span class="price-current">${formatMoney(lineBefore)}</span>`
              }
            </div>
            <div>
              <div class="cart-qty">
                <button type="button" data-qty-delta="-1" data-entry-key="${entryKey}">-</button>
                <span>${entry.qty}</span>
                <button type="button" data-qty-delta="1" data-entry-key="${entryKey}">+</button>
              </div>
              <button type="button" class="cart-remove" data-remove-key="${entryKey}">${t('removeBtn')}</button>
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

// ---------- Custom Checkout ----------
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
    (pos) => applyDetectedZone(classifyEgyptCoordinates(pos.coords.latitude, pos.coords.longitude)),
    () => applyDetectedZone('cairo'),
    { timeout: 3500 }
  );
}

function renderCartAndBundleState() {
  const metrics = computeCartMetrics();

  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = metrics.totalQty;
  });

  renderBogoBuilderDock(metrics);

  document.getElementById('miniStep1').classList.toggle('is-done', metrics.hasSneaker);
  document.getElementById('miniStep2').classList.toggle('is-done', metrics.bogoUnlocked);

  const tracker = document.getElementById('bundleTracker');
  const trackerText = document.getElementById('bundleTrackerText');
  const trackerBtn = document.getElementById('bundleTrackerAction');
  tracker.classList.remove('is-unlocked', 'is-partial');

  if (metrics.bogoUnlocked) {
    tracker.classList.add('is-unlocked');
    trackerText.innerHTML = `${t('trackerUnlocked')} (${formatMoney(metrics.rawSubtotal)} &rarr; <strong>${formatMoney(metrics.finalTotal)}</strong>)`;
    trackerBtn.hidden = false;
    trackerBtn.textContent = t('trackerBtnCart');
  } else if (metrics.needBag) {
    tracker.classList.add('is-partial');
    trackerText.innerHTML = `<strong>${t('reminderNeedBagTitle')}</strong>`;
    trackerBtn.hidden = false;
    trackerBtn.textContent = t('reminderNeedBagCta');
  } else if (metrics.needSneaker) {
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
  if (state.view === 'product') renderProductPage();
  renderCheckoutView();
}

// ---------- Cart Mutations ----------
function addToCart(productId, variantIdx, size, qty = 1, skipDrawer = false) {
  const prod = getProduct(productId);
  if (!prod) return;
  const variant = prod.variants[variantIdx] || prod.variants[0];
  if (!variant.available) return;

  const chosenSize = size || prod.sizes[0];
  const existing = state.cart.find((item) => item.variantId === variant.id && item.size === chosenSize);
  if (existing) {
    existing.qty += qty;
  } else {
    state.cart.push({ productId, variantId: variant.id, size: chosenSize, qty });
  }

  state.pickingSizeId = null;
  renderCartAndBundleState();
  if (!skipDrawer) openCartDrawer();

  const metrics = computeCartMetrics();
  if (metrics.bogoUnlocked) {
    showToast(t('reminderUnlockedTitle'));
  } else {
    showToast(`${prod.title[state.lang]} (${variant.color[state.lang]})`);
  }
}

function openProductPage(productId) {
  const prod = getProduct(productId) || PRODUCTS[0];
  state.activeProductId = prod.id;
  state.pdpSize = prod.sizes[0];
  state.pdpQty = 1;
  setView('product');
}

// ---------- View Routing ----------
function setView(viewName) {
  state.view = viewName;
  const storefront = document.getElementById('storefrontView');
  const productPage = document.getElementById('productPageView');
  const cartPage = document.getElementById('cartPageView');
  const checkoutPage = document.getElementById('checkoutPageView');
  const adsBanner = document.getElementById('adsRouteBanner');
  const homeEditorial = document.getElementById('homeEditorialSection');

  document.querySelectorAll('.demo-tab').forEach((tab) => {
    const active = tab.dataset.viewTarget === viewName;
    tab.classList.toggle('is-active', active);
    tab.setAttribute('aria-selected', String(active));
  });

  storefront.hidden = !(viewName === 'home' || viewName === 'offer');
  productPage.hidden = viewName !== 'product';
  cartPage.hidden = viewName !== 'cart';
  checkoutPage.hidden = viewName !== 'checkout';

  if (viewName === 'home' || viewName === 'offer') {
    adsBanner.hidden = viewName !== 'offer';
    homeEditorial.hidden = viewName === 'offer';
  }

  if (viewName === 'product') renderProductPage();

  if (viewName === 'checkout') {
    document.getElementById('checkoutForm').hidden = false;
    document.getElementById('orderConfirmedBox').hidden = true;
    renderCheckoutView();
  }

  if (viewName === 'offer') window.location.hash = '#/pages/new-year-bogo';
  else if (viewName === 'product') window.location.hash = `#/products/${state.activeProductId}`;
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

function openMobileNav() {
  const d = document.getElementById('mobileNavDrawer');
  d.classList.add('is-open');
  d.setAttribute('aria-hidden', 'false');
}

function closeMobileNav() {
  const d = document.getElementById('mobileNavDrawer');
  if (document.activeElement && d.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  d.classList.remove('is-open');
  d.setAttribute('aria-hidden', 'true');
}

function openSizeGuide() {
  const m = document.getElementById('sizeGuideModal');
  m.classList.add('is-open');
  m.setAttribute('aria-hidden', 'false');
}

function closeSizeGuide() {
  const m = document.getElementById('sizeGuideModal');
  if (document.activeElement && m.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  m.classList.remove('is-open');
  m.setAttribute('aria-hidden', 'true');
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
  if (e.target.closest('[data-close-nav]')) closeMobileNav();

  const viewBtn = e.target.closest('[data-view-target]');
  if (viewBtn) {
    e.preventDefault();
    if (viewBtn.hasAttribute('data-close-cart')) closeCartDrawer();
    setView(viewBtn.dataset.viewTarget);
    return;
  }

  const navScroll = e.target.closest('[data-nav-scroll]');
  if (navScroll) {
    e.preventDefault();
    const targetId = navScroll.dataset.navScroll;
    if (state.view !== 'home' && state.view !== 'offer') setView('home');
    setTimeout(() => document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 90);
    return;
  }

  const budgetLink = e.target.closest('[data-budget-max],[data-budget-min]');
  if (budgetLink) {
    e.preventDefault();
    setView('home');
    setTimeout(() => document.getElementById('sneakersSection')?.scrollIntoView({ behavior: 'smooth' }), 90);
    showToast(budgetLink.textContent);
    return;
  }

  const policyLink = e.target.closest('[data-policy-toast]');
  if (policyLink) {
    e.preventDefault();
    showToast(`${policyLink.textContent} — ayostoreegypt.com`);
    return;
  }

  const pdpVar = e.target.closest('[data-pdp-var]');
  if (pdpVar) {
    state.selectedVariants[state.activeProductId] = Number(pdpVar.dataset.pdpVar);
    renderProductPage();
    renderCatalogs();
    return;
  }

  const pdpStep = e.target.closest('[data-pdp-step]');
  if (pdpStep) {
    const prod = getProduct(state.activeProductId);
    const cur = state.selectedVariants[prod.id] || 0;
    const len = prod.variants.length;
    state.selectedVariants[prod.id] = (cur + Number(pdpStep.dataset.pdpStep) + len) % len;
    renderProductPage();
    return;
  }

  const pdpSize = e.target.closest('[data-pdp-size]');
  if (pdpSize) {
    state.pdpSize = pdpSize.dataset.pdpSize;
    renderProductPage();
    return;
  }

  const pdpQty = e.target.closest('[data-pdp-qty]');
  if (pdpQty) {
    state.pdpQty = Math.max(1, state.pdpQty + Number(pdpQty.dataset.pdpQty));
    renderProductPage();
    return;
  }

  if (e.target.closest('#pdpAddBtn')) {
    const prod = getProduct(state.activeProductId);
    addToCart(prod.id, state.selectedVariants[prod.id] || 0, state.pdpSize, state.pdpQty);
    return;
  }

  if (e.target.closest('#pdpBuyNowBtn')) {
    const prod = getProduct(state.activeProductId);
    addToCart(prod.id, state.selectedVariants[prod.id] || 0, state.pdpSize, state.pdpQty, true);
    setView('checkout');
    return;
  }

  if (e.target.closest('#openSizeGuideFromPdp')) {
    openSizeGuide();
    return;
  }

  const catJump = e.target.closest('[data-pdp-cat-jump]');
  if (catJump) {
    setView('home');
    setTimeout(() => document.getElementById(catJump.dataset.pdpCatJump)?.scrollIntoView({ behavior: 'smooth' }), 100);
    return;
  }

  // TikTok Hero Video Sound Toggle
  const muteBtn = e.target.closest('[data-mute-reel]');
  if (muteBtn) {
    const idx = Number(muteBtn.dataset.muteReel);
    const cards = document.querySelectorAll('.reel-card');
    const targetCard = cards[idx];
    const targetVid = targetCard?.querySelector('video');
    if (!targetVid) return;

    const willUnmute = targetVid.muted;
    cards.forEach((c) => {
      c.classList.remove('is-unmuted');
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
      targetCard.classList.add('is-unmuted');
      targetCard.classList.remove('is-paused');
      targetVid.muted = false;
      targetVid.play().catch(() => {});
      muteBtn.setAttribute('aria-pressed', 'true');
      muteBtn.querySelector('.reel-mute-icon').innerHTML = '&#128266;';
      muteBtn.querySelector('.reel-mute-text').textContent = t('soundOn');
    }
    return;
  }

  const likeBtn = e.target.closest('[data-like-reel]');
  if (likeBtn) {
    const liked = likeBtn.classList.toggle('is-liked');
    const countEl = likeBtn.querySelector('.reel-like-count');
    const base = Number(countEl?.dataset.baseLikes || 980);
    if (countEl) {
      const val = liked ? base + 1 : base;
      countEl.textContent = val >= 1000 ? `${(val / 1000).toFixed(1)}K` : String(val);
    }
    return;
  }

  if (e.target.closest('[data-share-reel]')) {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    showToast(state.lang === 'ar' ? 'تم نسخ رابط الفيديو!' : 'Reel link copied!');
    return;
  }

  const reelVideo = e.target.closest('.reel-video');
  if (reelVideo) {
    const card = reelVideo.closest('.reel-card');
    const now = Date.now();
    const lastTap = Number(card.dataset.lastTap || 0);
    card.dataset.lastTap = String(now);

    if (now - lastTap < 290) {
      const rect = card.getBoundingClientRect();
      const heart = document.createElement('span');
      heart.className = 'reel-heart-burst';
      heart.innerHTML = '&hearts;';
      heart.style.left = `${e.clientX - rect.left}px`;
      heart.style.top = `${e.clientY - rect.top}px`;
      card.appendChild(heart);
      setTimeout(() => heart.remove(), 750);

      const likeBtnInCard = card.querySelector('[data-like-reel]');
      if (likeBtnInCard && !likeBtnInCard.classList.contains('is-liked')) {
        likeBtnInCard.click();
      }
      if (reelVideo.paused) {
        reelVideo.play().catch(() => {});
        card.classList.remove('is-paused');
      }
    } else {
      if (reelVideo.paused) {
        reelVideo.play().catch(() => {});
        card.classList.remove('is-paused');
      } else {
        reelVideo.pause();
        card.classList.add('is-paused');
      }
    }
    return;
  }

  const nextReelBtn = e.target.closest('[data-next-reel]');
  if (nextReelBtn) {
    const targetCard = document.querySelector(`#tiktokGrid [data-reel-idx="${nextReelBtn.dataset.nextReel}"]`);
    targetCard?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return;
  }

  const upsellBtn = e.target.closest('[data-upsell-add]');
  if (upsellBtn) {
    addToCart(upsellBtn.dataset.upsellAdd, 0);
    return;
  }

  if (e.target.closest('[data-go-checkout]')) {
    closeCartDrawer();
    setView('checkout');
    return;
  }

  const sw = e.target.closest('[data-swatch-product]');
  if (sw) {
    state.selectedVariants[sw.dataset.swatchProduct] = Number(sw.dataset.swatchIdx);
    renderCatalogs();
    return;
  }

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

  const wish = e.target.closest('[data-wish-id]');
  if (wish) {
    e.stopPropagation();
    const pid = wish.dataset.wishId;
    if (state.wishlist.has(pid)) state.wishlist.delete(pid);
    else state.wishlist.add(pid);
    renderCatalogs();
    if (state.view === 'product') renderProductPage();
    return;
  }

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

  const pdpTrigger = e.target.closest('[data-open-pdp]');
  if (pdpTrigger && !e.target.closest('.ayo-size-drawer')) {
    const fsWrap = document.getElementById('tiktokFeedWrap');
    if (fsWrap?.classList.contains('is-fullscreen')) {
      fsWrap.classList.remove('is-fullscreen');
      document.body.style.overflow = '';
      document.getElementById('fullscreenBtnLabel').textContent = t('expandTikTok');
    }
    openProductPage(pdpTrigger.dataset.openPdp);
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

document.getElementById('openMobileDrawerBtn').addEventListener('click', openMobileNav);
document.getElementById('desktopSizeGuideBtn').addEventListener('click', openSizeGuide);
document.getElementById('mobileSizeGuideBtn').addEventListener('click', openSizeGuide);
document.getElementById('sizeGuideCloseBtn').addEventListener('click', closeSizeGuide);
document.getElementById('sizeGuideModal').addEventListener('click', (e) => {
  if (e.target.id === 'sizeGuideModal') closeSizeGuide();
});

document.getElementById('footerNewsletterForm').addEventListener('submit', (e) => {
  e.preventDefault();
  e.target.reset();
  showToast(state.lang === 'ar' ? 'تم اشتراكك بنجاح في نشرة AYO!' : 'Subscribed to AYO Store drops!');
});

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
    <p style="margin:0 0 6px; font-weight:700;">${state.lang === 'ar' ? 'رقم الطلب:' : 'Order Reference:'} #AYO-2027</p>
    <p style="margin:0 0 14px; font-size:13.5px; color:var(--ink-soft);">
      ${state.lang === 'ar' ? rate.ar : rate.en} (${formatMoney(rate.fee)}) &bull; ${state.lang === 'ar' ? 'الإجمالي:' : 'Total:'} <strong>${formatMoney(total)}</strong>
    </p>
    <button type="button" class="checkout-btn" style="max-width:260px;" data-view-target="home">${t('continueShopping')}</button>
  `;
});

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
  if (metrics.bogoUnlocked) openCartDrawer();
  else document.getElementById('bagsSection').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('headerWishBtn').addEventListener('click', () => {
  state.onlyWishlistFilter = !state.onlyWishlistFilter;
  renderCatalogs();
});

document.getElementById('langToggleBtn').addEventListener('click', () => {
  state.lang = state.lang === 'en' ? 'ar' : 'en';
  applyStaticTranslations();
  renderCartAndBundleState();
});

document.getElementById('copyAdsLinkBtn').addEventListener('click', () => {
  navigator.clipboard?.writeText('https://ayostoreegypt.com/pages/new-year-bogo').catch(() => {});
  showToast('https://ayostoreegypt.com/pages/new-year-bogo');
});

// Live Countdown to New Year's Eve / Jan 1 2027
function updateNewYearCountdown() {
  const target = new Date('2027-01-01T00:00:00+02:00').getTime();
  const diffSec = Math.max(0, Math.floor((target - Date.now()) / 1000));
  document.getElementById('cdDays').textContent = String(Math.floor(diffSec / 86400)).padStart(2, '0');
  document.getElementById('cdHours').textContent = String(Math.floor((diffSec % 86400) / 3600)).padStart(2, '0');
  document.getElementById('cdMins').textContent = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
  document.getElementById('cdSecs').textContent = String(diffSec % 60).padStart(2, '0');
}
updateNewYearCountdown();
setInterval(updateNewYearCountdown, 1000);

function initTikTokDynamics() {
  const feedWrap = document.getElementById('tiktokFeedWrap');
  const grid = document.getElementById('tiktokGrid');
  const fsBtn = document.getElementById('toggleFullscreenReelsBtn');
  const fsLabel = document.getElementById('fullscreenBtnLabel');

  document.querySelectorAll('.reel-card').forEach((card) => {
    const vid = card.querySelector('.reel-video');
    const fill = card.querySelector('.reel-progress__fill');
    if (!vid || !fill) return;
    vid.addEventListener('timeupdate', () => {
      if (vid.duration) fill.style.width = `${(vid.currentTime / vid.duration) * 100}%`;
    });
  });

  if (grid && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const isMobileOrFs = window.innerWidth < 860 || feedWrap?.classList.contains('is-fullscreen');
        if (!isMobileOrFs) return;
        entries.forEach((entry) => {
          const vid = entry.target.querySelector('.reel-video');
          if (!vid) return;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            vid.play().catch(() => {});
            entry.target.classList.remove('is-paused');
          } else {
            vid.pause();
          }
        });
      },
      { root: grid, threshold: [0.2, 0.65] }
    );
    document.querySelectorAll('.reel-card').forEach((card) => io.observe(card));
  }

  function setFullscreen(on) {
    if (!feedWrap || !fsLabel) return;
    feedWrap.classList.toggle('is-fullscreen', on);
    document.body.style.overflow = on ? 'hidden' : '';
    fsLabel.textContent = on ? t('exitTikTok') : t('expandTikTok');
  }

  fsBtn?.addEventListener('click', () => {
    setFullscreen(!feedWrap.classList.contains('is-fullscreen'));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && feedWrap?.classList.contains('is-fullscreen')) {
      setFullscreen(false);
    }
  });
}

// Boot & Hash Router
initTikTokDynamics();
applyStaticTranslations();
renderCartAndBundleState();
if (window.location.hash.includes('new-year-bogo') || window.location.hash.includes('sneakers-bag-offer')) {
  setView('offer');
} else if (window.location.hash.includes('/products/')) {
  openProductPage(window.location.hash.split('/products/')[1]);
} else if (window.location.hash.includes('cart')) {
  setView('cart');
} else if (window.location.hash.includes('checkout')) {
  setView('checkout');
}
