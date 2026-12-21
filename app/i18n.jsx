'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const languageKey = 'siraj-makeup-language';

export const languages = [
  { code: 'en', name: 'English', direction: 'ltr' },
  { code: 'ar', name: 'العربية', direction: 'rtl' },
  { code: 'ml', name: 'മലയാളം', direction: 'ltr' },
];

const messages = {
  en: {
    language: 'Language', changeLanguage: 'Change language', skip: 'Skip to content', footerShopNav: 'Footer shop navigation', footerStudioNav: 'Footer studio navigation',
    home: 'Siraj Makeup home', nav: 'Main navigation', shop: 'Shop', categories: 'Categories',
    bestSellers: 'Best Sellers', justLanded: 'Just landed', instagram: 'Instagram', signIn: 'Sign In',
    openNavigation: 'Open navigation', closeNavigation: 'Close navigation', switchToLight: 'Switch to light mode', switchToDark: 'Switch to dark mode',
    shopNow: 'Shop Now', exploreLipCare: 'Explore Lip Care', featuredPieces: 'Featured Pieces',
    seeAllFeatured: 'See All Featured', viewAllBestSellers: 'View All Best Sellers',
    shopByCategory: 'Shop by category', viewAllCategories: 'View all categories',
    fullGallery: 'The full gallery', findFavourite: 'Find your next favourite.',
    browseProducts: 'Browse beauty products or filter by category.', viewAllProducts: 'View All Products',
    newAtSiraj: 'New at Siraj Makeup', justLandedTitle: 'Just Landed',
    exploreLatest: 'Explore the latest products from Siraj Makeup.',
    followAlong: 'Follow along', fromInstagram: 'From Instagram',
    previousPost: 'Previous Instagram post', nextPost: 'Next Instagram post',
    instagramPosts: 'Siraj Makeup Instagram posts and reels', watchReel: 'Watch reel', viewPost: 'View post',
    openInstagram: 'Open on Instagram', instagramReel: 'Instagram Reel', instagramPost: 'Instagram Post',
    closePreview: 'Close preview', featured: 'Featured', priceToConfirm: 'Price to be confirmed',
    filterProducts: 'Filter products', all: 'All', allProducts: 'All Products',
    browseCategories: 'Browse product categories', viewAllCategoriesTitle: 'View All Categories',
    previewItem: 'Preview item', addToCart: 'Add to Cart', addedToCart: 'Added to your preview cart.',
    cartSaveError: 'This browser could not save your cart.', viewCategoryProducts: 'View All {category} Products',
    cart: 'Cart', item: 'item', items: 'items', quantity: 'Quantity {count}', remove: 'Remove', decrease: 'Decrease quantity', increase: 'Increase quantity',
    clearCart: 'Clear Cart', orderOnInstagram: 'Send Order on Instagram', copyOrder: 'Copy Order Details', orderCopied: 'Order details copied.',
    emptyCart: 'Your cart is empty.', cartPreviewNote: 'Items stay in this browser. Send your order details on Instagram to place the order.',
    continueShopping: 'Continue Shopping', viewProduct: 'View Product',
    studioNotes: 'Studio notes', newsletterTitle: 'A little more Siraj Makeup',
    newsletterDescription: 'Get emails about new arrivals from Siraj Makeup.', emailAddress: 'Email address',
    subscribe: 'Subscribe', newsletterUnavailable: 'Newsletter signup will open when the mailing list is connected.',
    findInstagram: 'Find us on Instagram', followDescription: 'Follow @siraj.makeup for product looks and updates.',
    followInstagram: 'Follow on Instagram', viewInstagramGallery: 'View Instagram gallery',
    explore: 'Explore', shopAll: 'Shop all', studio: 'The studio', trackOrder: 'Track an Order',
    contactSupport: 'Contact Support', cosmetics: 'Siraj Makeup · Cosmetics',
    customerAccountsUnavailable: 'Customer accounts are unavailable in this preview.',
    account: 'Account', checkout: 'Checkout', checkoutUnavailable: 'Checkout and payments are unavailable in this preview.',
    trackingUnavailable: 'Order tracking will be available once the store accepts orders.',
    supportUnavailable: 'Support contact details will appear here when available.', shoppingCart: 'Shopping Cart',
    categoryFace: 'Face Care', categoryBody: 'Body Care', categoryHair: 'Hair Care',
    categoryLip: 'Lip Care', categoryTools: 'Makeup Tools', categoryBodyHair: 'Body & Hair',
    categoryLipsGifts: 'Lips & Gifts', categoryGifts: 'Gifts', categoryBaby: 'Baby Care', categoryBundles: 'Bundles',
    collectionFeatured: 'Featured Pieces', collectionBestSellers: 'Best Sellers', collectionJustLanded: 'Just Landed',
    categoryProducts: 'Category Products',
  },
  ar: {
    language: 'اللغة', changeLanguage: 'تغيير اللغة', skip: 'انتقل إلى المحتوى', footerShopNav: 'روابط التسوق في التذييل', footerStudioNav: 'روابط الاستوديو في التذييل',
    home: 'الصفحة الرئيسية لسراج ميك أب', nav: 'القائمة الرئيسية', shop: 'تسوق', categories: 'الفئات',
    bestSellers: 'الأكثر مبيعًا', justLanded: 'وصل حديثًا', instagram: 'إنستغرام', signIn: 'تسجيل الدخول',
    openNavigation: 'فتح القائمة', closeNavigation: 'إغلاق القائمة', switchToLight: 'التبديل إلى الوضع الفاتح', switchToDark: 'التبديل إلى الوضع الداكن',
    shopNow: 'تسوق الآن', exploreLipCare: 'اكتشفي العناية بالشفاه', featuredPieces: 'اختيارات مميزة',
    seeAllFeatured: 'عرض كل الاختيارات', viewAllBestSellers: 'عرض الأكثر مبيعًا',
    shopByCategory: 'تسوق حسب الفئة', viewAllCategories: 'عرض كل الفئات',
    fullGallery: 'تصفحي المجموعة كاملة', findFavourite: 'اكتشفي منتجك المفضل التالي.',
    browseProducts: 'تصفحي منتجات التجميل أو اختاري فئة.', viewAllProducts: 'عرض كل المنتجات',
    newAtSiraj: 'الجديد لدى سراج ميك أب', justLandedTitle: 'وصل حديثًا',
    exploreLatest: 'اكتشفي أحدث منتجات سراج ميك أب.',
    followAlong: 'تابعينا', fromInstagram: 'من إنستغرام',
    previousPost: 'منشور إنستغرام السابق', nextPost: 'منشور إنستغرام التالي',
    instagramPosts: 'منشورات ومقاطع سراج ميك أب على إنستغرام', watchReel: 'شاهدي المقطع', viewPost: 'عرض المنشور',
    openInstagram: 'افتحي على إنستغرام', instagramReel: 'مقطع إنستغرام', instagramPost: 'منشور إنستغرام',
    closePreview: 'إغلاق المعاينة', featured: 'مميز', priceToConfirm: 'سيتم تأكيد السعر',
    filterProducts: 'تصفية المنتجات', all: 'الكل', allProducts: 'كل المنتجات',
    browseCategories: 'تصفح فئات المنتجات', viewAllCategoriesTitle: 'عرض كل الفئات',
    previewItem: 'منتج للمعاينة', addToCart: 'أضيفي إلى السلة', addedToCart: 'أُضيف إلى سلة المعاينة.',
    cartSaveError: 'تعذر حفظ السلة في هذا المتصفح.', viewCategoryProducts: 'عرض كل منتجات {category}',
    cart: 'السلة', item: 'منتج', items: 'منتجات', quantity: 'الكمية {count}', remove: 'إزالة', decrease: 'تقليل الكمية', increase: 'زيادة الكمية',
    clearCart: 'تفريغ السلة', orderOnInstagram: 'إرسال الطلب عبر إنستغرام', copyOrder: 'نسخ تفاصيل الطلب', orderCopied: 'تم نسخ تفاصيل الطلب.',
    emptyCart: 'سلتك فارغة.', cartPreviewNote: 'تُحفظ المنتجات في هذا المتصفح. أرسلي تفاصيل طلبك على إنستغرام لإتمام الطلب.',
    continueShopping: 'متابعة التسوق', viewProduct: 'عرض المنتج',
    studioNotes: 'أخبار الاستوديو', newsletterTitle: 'المزيد من سراج ميك أب',
    newsletterDescription: 'تصلك رسائل عن المنتجات الجديدة من سراج ميك أب.', emailAddress: 'البريد الإلكتروني',
    subscribe: 'اشتراك', newsletterUnavailable: 'سيتاح التسجيل في النشرة عند ربط القائمة البريدية.',
    findInstagram: 'تجدينا على إنستغرام', followDescription: 'تابعينا @siraj.makeup لاكتشاف الإطلالات وآخر الأخبار.',
    followInstagram: 'تابعينا على إنستغرام', viewInstagramGallery: 'عرض معرض إنستغرام',
    explore: 'اكتشفي', shopAll: 'تسوقي الكل', studio: 'الاستوديو', trackOrder: 'تتبع طلب',
    contactSupport: 'تواصلي مع الدعم', cosmetics: 'سراج ميك أب · مستحضرات تجميل',
    customerAccountsUnavailable: 'حسابات العملاء غير متاحة في هذه المعاينة.',
    account: 'الحساب', checkout: 'إتمام الشراء', checkoutUnavailable: 'إتمام الشراء والدفع غير متاحين في هذه المعاينة.',
    trackingUnavailable: 'سيتاح تتبع الطلبات عند بدء المتجر باستقبال الطلبات.',
    supportUnavailable: 'ستظهر معلومات الدعم هنا عند توفرها.', shoppingCart: 'سلة التسوق',
    categoryFace: 'العناية بالوجه', categoryBody: 'العناية بالجسم', categoryHair: 'العناية بالشعر',
    categoryLip: 'العناية بالشفاه', categoryTools: 'أدوات التجميل', categoryBodyHair: 'الجسم والشعر',
    categoryLipsGifts: 'الشفاه والهدايا', categoryGifts: 'الهدايا', categoryBaby: 'العناية بالطفل', categoryBundles: 'المجموعات',
    collectionFeatured: 'اختيارات مميزة', collectionBestSellers: 'الأكثر مبيعًا', collectionJustLanded: 'وصل حديثًا',
    categoryProducts: 'منتجات الفئة',
  },
  ml: {
    language: 'ഭാഷ', changeLanguage: 'ഭാഷ മാറ്റുക', skip: 'ഉള്ളടക്കത്തിലേക്ക് പോകുക', footerShopNav: 'ഫൂട്ടറിലെ ഷോപ്പ് നാവിഗേഷൻ', footerStudioNav: 'ഫൂട്ടറിലെ സ്റ്റുഡിയോ നാവിഗേഷൻ',
    home: 'സിറാജ് മേക്കപ്പ് ഹോം', nav: 'പ്രധാന നാവിഗേഷൻ', shop: 'ഷോപ്പ്', categories: 'വിഭാഗങ്ങൾ',
    bestSellers: 'ജനപ്രിയ ഉൽപ്പന്നങ്ങൾ', justLanded: 'പുതിയ വരവുകൾ', instagram: 'ഇൻസ്റ്റാഗ്രാം', signIn: 'സൈൻ ഇൻ',
    openNavigation: 'നാവിഗേഷൻ തുറക്കുക', closeNavigation: 'നാവിഗേഷൻ അടയ്ക്കുക', switchToLight: 'ലൈറ്റ് മോഡിലേക്ക് മാറുക', switchToDark: 'ഡാർക്ക് മോഡിലേക്ക് മാറുക',
    shopNow: 'ഇപ്പോൾ ഷോപ്പ് ചെയ്യുക', exploreLipCare: 'ലിപ് കെയർ കാണുക', featuredPieces: 'തിരഞ്ഞെടുത്തവ',
    seeAllFeatured: 'തിരഞ്ഞെടുത്തവയെല്ലാം കാണുക', viewAllBestSellers: 'ജനപ്രിയ ഉൽപ്പന്നങ്ങളെല്ലാം കാണുക',
    shopByCategory: 'വിഭാഗം അനുസരിച്ച് ഷോപ്പ് ചെയ്യുക', viewAllCategories: 'എല്ലാ വിഭാഗങ്ങളും കാണുക',
    fullGallery: 'മുഴുവൻ ശേഖരം', findFavourite: 'നിങ്ങളുടെ അടുത്ത പ്രിയപ്പെട്ടത് കണ്ടെത്തൂ.',
    browseProducts: 'സൗന്ദര്യ ഉൽപ്പന്നങ്ങൾ കാണുക അല്ലെങ്കിൽ വിഭാഗം തിരഞ്ഞെടുക്കുക.', viewAllProducts: 'എല്ലാ ഉൽപ്പന്നങ്ങളും കാണുക',
    newAtSiraj: 'സിറാജ് മേക്കപ്പിലെ പുതുമകൾ', justLandedTitle: 'പുതിയ വരവുകൾ',
    exploreLatest: 'സിറാജ് മേക്കപ്പിലെ ഏറ്റവും പുതിയ ഉൽപ്പന്നങ്ങൾ കാണുക.',
    followAlong: 'കൂടെയിരിക്കുക', fromInstagram: 'ഇൻസ്റ്റാഗ്രാമിൽ നിന്ന്',
    previousPost: 'മുമ്പത്തെ ഇൻസ്റ്റാഗ്രാം പോസ്റ്റ്', nextPost: 'അടുത്ത ഇൻസ്റ്റാഗ്രാം പോസ്റ്റ്',
    instagramPosts: 'സിറാജ് മേക്കപ്പിന്റെ ഇൻസ്റ്റാഗ്രാം പോസ്റ്റുകളും റീലുകളും', watchReel: 'റീൽ കാണുക', viewPost: 'പോസ്റ്റ് കാണുക',
    openInstagram: 'ഇൻസ്റ്റാഗ്രാമിൽ തുറക്കുക', instagramReel: 'ഇൻസ്റ്റാഗ്രാം റീൽ', instagramPost: 'ഇൻസ്റ്റാഗ്രാം പോസ്റ്റ്',
    closePreview: 'പ്രിവ്യൂ അടയ്ക്കുക', featured: 'തിരഞ്ഞെടുത്തത്', priceToConfirm: 'വില പിന്നീട് അറിയിക്കും',
    filterProducts: 'ഉൽപ്പന്നങ്ങൾ ഫിൽട്ടർ ചെയ്യുക', all: 'എല്ലാം', allProducts: 'എല്ലാ ഉൽപ്പന്നങ്ങളും',
    browseCategories: 'ഉൽപ്പന്ന വിഭാഗങ്ങൾ കാണുക', viewAllCategoriesTitle: 'എല്ലാ വിഭാഗങ്ങളും കാണുക',
    previewItem: 'പ്രിവ്യൂ ഉൽപ്പന്നം', addToCart: 'കാർട്ടിലേക്ക് ചേർക്കുക', addedToCart: 'പ്രിവ്യൂ കാർട്ടിലേക്ക് ചേർത്തു.',
    cartSaveError: 'ഈ ബ്രൗസറിൽ കാർട്ട് സംരക്ഷിക്കാനായില്ല.', viewCategoryProducts: '{category} ഉൽപ്പന്നങ്ങളെല്ലാം കാണുക',
    cart: 'കാർട്ട്', item: 'ഉൽപ്പന്നം', items: 'ഉൽപ്പന്നങ്ങൾ', quantity: 'എണ്ണം {count}', remove: 'നീക്കം ചെയ്യുക', decrease: 'എണ്ണം കുറയ്ക്കുക', increase: 'എണ്ണം വർദ്ധിപ്പിക്കുക',
    clearCart: 'കാർട്ട് ശൂന്യമാക്കുക', orderOnInstagram: 'ഇൻസ്റ്റാഗ്രാമിൽ ഓർഡർ അയയ്ക്കുക', copyOrder: 'ഓർഡർ വിശദങ്ങൾ പകർത്തുക', orderCopied: 'ഓർഡർ വിശദങ്ങൾ പകർത്തി.',
    emptyCart: 'നിങ്ങളുടെ കാർട്ട് ശൂന്യമാണ്.', cartPreviewNote: 'ഉൽപ്പന്നങ്ങൾ ഈ ബ്രൗസറിൽ സംരക്ഷിക്കപ്പെടും. ഓർഡർ നൽകാൻ ഇൻസ്റ്റാഗ്രാമിൽ ഓർഡർ വിശദങ്ങൾ അയയ്ക്കുക.',
    continueShopping: 'ഷോപ്പിംഗ് തുടരുക', viewProduct: 'ഉൽപ്പന്നം കാണുക',
    studioNotes: 'സ്റ്റുഡിയോ വാർത്തകൾ', newsletterTitle: 'സിറാജ് മേക്കപ്പിൽ നിന്ന് കൂടുതൽ',
    newsletterDescription: 'പുതിയ സിറാജ് മേക്കപ്പ് ഉൽപ്പന്നങ്ങളെക്കുറിച്ചുള്ള ഇമെയിലുകൾ ലഭിക്കും.', emailAddress: 'ഇമെയിൽ വിലാസം',
    subscribe: 'സബ്സ്ക്രൈബ് ചെയ്യുക', newsletterUnavailable: 'മെയിലിംഗ് ലിസ്റ്റ് ബന്ധിപ്പിക്കുമ്പോൾ സൈൻ അപ്പ് ലഭ്യമാകും.',
    findInstagram: 'ഇൻസ്റ്റാഗ്രാമിൽ ഞങ്ങളെ കണ്ടെത്തൂ', followDescription: 'ഉൽപ്പന്ന ലുക്കുകൾക്കും അപ്‌ഡേറ്റുകൾക്കുമായി @siraj.makeup പിന്തുടരൂ.',
    followInstagram: 'ഇൻസ്റ്റാഗ്രാമിൽ പിന്തുടരുക', viewInstagramGallery: 'ഇൻസ്റ്റാഗ്രാം ഗാലറി കാണുക',
    explore: 'കണ്ടെത്തൂ', shopAll: 'എല്ലാം ഷോപ്പ് ചെയ്യുക', studio: 'സ്റ്റുഡിയോ', trackOrder: 'ഓർഡർ ട്രാക്ക് ചെയ്യുക',
    contactSupport: 'സപ്പോർട്ടുമായി ബന്ധപ്പെടുക', cosmetics: 'സിറാജ് മേക്കപ്പ് · സൗന്ദര്യവർധകങ്ങൾ',
    customerAccountsUnavailable: 'ഈ പ്രിവ്യൂവിൽ ഉപഭോക്തൃ അക്കൗണ്ടുകൾ ലഭ്യമല്ല.',
    account: 'അക്കൗണ്ട്', checkout: 'ചെക്ക്ഔട്ട്', checkoutUnavailable: 'ഈ പ്രിവ്യൂവിൽ ചെക്ക്ഔട്ടും പേയ്‌മെന്റും ലഭ്യമല്ല.',
    trackingUnavailable: 'സ്റ്റോർ ഓർഡറുകൾ സ്വീകരിക്കുമ്പോൾ ഓർഡർ ട്രാക്കിംഗ് ലഭ്യമാകും.',
    supportUnavailable: 'സപ്പോർട്ട് വിവരങ്ങൾ ലഭ്യമാകുമ്പോൾ ഇവിടെ കാണിക്കും.', shoppingCart: 'ഷോപ്പിംഗ് കാർട്ട്',
    categoryFace: 'മുഖ സംരക്ഷണം', categoryBody: 'ശരീര സംരക്ഷണം', categoryHair: 'മുടി സംരക്ഷണം',
    categoryLip: 'ചുണ്ടുകളുടെ സംരക്ഷണം', categoryTools: 'മേക്കപ്പ് ഉപകരണങ്ങൾ', categoryBodyHair: 'ശരീരവും മുടിയും',
    categoryLipsGifts: 'ലിപ്സും സമ്മാനങ്ങളും', categoryGifts: 'സമ്മാനങ്ങൾ', categoryBaby: 'ശിശു സംരക്ഷണം', categoryBundles: 'ബണ്ടിലുകൾ',
    collectionFeatured: 'തിരഞ്ഞെടുത്തവ', collectionBestSellers: 'ജനപ്രിയ ഉൽപ്പന്നങ്ങൾ', collectionJustLanded: 'പുതിയ വരവുകൾ',
    categoryProducts: 'വിഭാഗത്തിലെ ഉൽപ്പന്നങ്ങൾ',
  },
};

const productNames = {
  'florucci-blusher-contour-palette': { ar: 'لوحة بلاشر وكنتور فلوروتشي', ml: 'ഫ്ലോറൂച്ചി ബ്ലഷർ & കോൺടൂർ പാലറ്റ്' },
  'florucci-long-wear-lipstick': { ar: 'أحمر شفاه فلوروتشي طويل الأمد', ml: 'ഫ്ലോറൂച്ചി ലോംഗ്-വെയർ ലിപ്സ്റ്റിക്' },
  'siraj-lavish-elegance-brush-set': { ar: 'مجموعة فرش سراج ميك أب الفاخرة 15 قطعة', ml: 'സിറാജ് മേക്കപ്പ് ലാവിഷ് എലഗൻസ് 15 പീസ് ബ്രഷ് സെറ്റ്' },
  'future-makeup-pro-matte-filter-concealer': { ar: 'كونسيلر فوتشر ميك أب برو مات فلتر', ml: 'ഫ്യൂച്ചർ മേക്കപ്പ് പ്രോ മാറ്റ് ഫിൽട്ടർ കോൺസീലർ' },
  'florucci-lip-gloss': { ar: 'ملمع شفاه فلوروتشي', ml: 'ഫ്ലോറൂച്ചി ലിപ് ഗ്ലോസ്' },
  'pwp-hyalu-collagen-serum': { ar: 'سيروم بي دبليو بي هايالو كولاجين', ml: 'PWP ഹൈയാലു കോളാജൻ സെറം' },
  'florucci-lip-liner-pencil': { ar: 'قلم تحديد شفاه فلوروتشي', ml: 'ഫ്ലോറൂച്ചി ലിപ് ലൈനർ പെൻസിൽ' },
  'florucci-cleansing-wipes': { ar: 'مناديل فلوروتشي لإزالة المكياج', ml: 'ഫ്ലോറൂച്ചി മേക്കപ്പ് റിമൂവർ ക്ലീന്സിംഗ് വൈപ്‌സ്' },
  'character-glow-kit': { ar: 'مجموعة كاركتر إلوماينيت', ml: 'കാരക്ടർ ഗ്ലോ കിറ്റ്' },
  'future-makeup-pro-matte-filter-lip-paint': { ar: 'أحمر شفاه فوتشر ميك أب برو مات فلتر', ml: 'ഫ്യൂച്ചർ മേക്കപ്പ് പ്രോ മാറ്റ് ഫിൽട്ടർ ലിപ് പെയിന്റ്' },
  'character-studio-focus-foundation': { ar: 'كريم أساس سائل كاركتر ستوديو فوكس', ml: 'കാരക്ടർ സ്റ്റുഡിയോ ഫോക്കസ് ലിക്വിഡ് ഫൗണ്ടേഷൻ' },
  'florucci-liquid-lipstick': { ar: 'أحمر شفاه سائل فلوروتشي', ml: 'ഫ്ലോറൂച്ചി ലിക്വിഡ് ലിപ്സ്റ്റിക്' },
  'siraj-spa-gel-socks': { ar: 'جوارب جل سبا من سراج ميك أب', ml: 'സിറാജ് മേക്കപ്പ് സ്പാ ജെൽ സോക്സ്' },
  'florucci-nail-polish': { ar: 'طلاء أظافر فلوروتشي', ml: 'ഫ്ലോറൂച്ചി നെയിൽ പോളിഷ്' },
  'energy-no-lye-hair-relaxer': { ar: 'مصفّف شعر إنرجي خالي من الصودا الكاوية', ml: 'എൻർജി നോ-ലായ് ഹെയർ റിലാക്സർ' },
  'energy-hold-hair-spray': { ar: 'بخاخ تثبيت شعر إنرجي', ml: 'എൻർജി ഹോൾഡ് ഹെയർ സ്പ്രേ' },
  'character-lip-pencils': { ar: 'أقلام شفاه كاركتر', ml: 'കാരക്ടർ ലിപ് പെൻസിലുകൾ' },
  'future-makeup-luminous-glow': { ar: 'فوتشر ميك أب لومينوس جلو', ml: 'ഫ്യൂച്ചർ മേക്കപ്പ് ലൂമിനസ് ഗ്ലോ' },
  'character-micro-silk-compact-powder': { ar: 'بودرة كومباكت كاركتر مايكرو سيلك', ml: 'കാരക്ടർ മൈക്രോ സിൽക്ക് കോമ്പാക്റ്റ് പൗഡർ' },
  'character-black-out-concealer': { ar: 'كونسيلر كاركتر بلاك أوت', ml: 'കാരക്ടർ ബ്ലാക്ക് ഔട്ട് കോൺസീലർ' },
  'lanell-hair-bonding-glue': { ar: 'غراء تثبيت الشعر لانيل', ml: 'ലാനെൽ ഹെയർ ബോണ്ടിംഗ് ഗ്ലൂ' },
};

const categoryMessageKeys = {
  'face-care': 'categoryFace', 'body-care': 'categoryBody', 'hair-care': 'categoryHair',
  'lip-care': 'categoryLip', 'makeup-tools': 'categoryTools', 'body-and-hair': 'categoryBodyHair',
  'lips-and-gifts': 'categoryLipsGifts', gifts: 'categoryGifts', 'baby-care': 'categoryBaby', bundles: 'categoryBundles',
};

const collectionMessageKeys = {
  'Featured Pieces': 'collectionFeatured', 'Best Sellers': 'collectionBestSellers', 'Just Landed': 'collectionJustLanded',
  'All Products': 'allProducts', 'Face Care': 'categoryFace', 'Body Care': 'categoryBody',
  'Hair Care': 'categoryHair', 'Lip Care': 'categoryLip', 'Makeup Tools': 'categoryTools',
  'Body & Hair': 'categoryBodyHair', 'Lips & Gifts': 'categoryLipsGifts', Gifts: 'categoryGifts',
  'Baby Care': 'categoryBaby', Bundles: 'categoryBundles',
};

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState('en');

  useEffect(() => {
    function syncLanguage() {
      try {
        const saved = window.localStorage.getItem(languageKey);
        if (languages.some(language => language.code === saved)) setLocale(saved);
      } catch {}
    }
    syncLanguage();
    window.addEventListener('storage', syncLanguage);
    return () => window.removeEventListener('storage', syncLanguage);
  }, []);

  useEffect(() => {
    const language = languages.find(item => item.code === locale) ?? languages[0];
    document.documentElement.lang = language.code;
    document.documentElement.dir = language.direction;
  }, [locale]);

  function changeLanguage(nextLocale) {
    if (!languages.some(language => language.code === nextLocale)) return;
    setLocale(nextLocale);
    try { window.localStorage.setItem(languageKey, nextLocale); } catch {}
  }

  const value = useMemo(() => ({
    locale,
    setLocale: changeLanguage,
    t(key, params = {}) {
      const template = messages[locale]?.[key] ?? messages.en[key] ?? key;
      return template.replace(/\{(\w+)\}/g, (_, name) => String(params[name] ?? ''));
    },
    categoryName(slug, fallback) {
      const key = categoryMessageKeys[slug];
      return key ? messages[locale][key] : fallback;
    },
    collectionName(name) {
      const key = collectionMessageKeys[name];
      return key ? messages[locale][key] : name;
    },
    productName(product) {
      return locale === 'en' ? product.name : product['name_'+locale] || productNames[product.id]?.[locale] || product.name;
    },
  }), [locale]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useI18n must be used within LanguageProvider');
  return context;
}