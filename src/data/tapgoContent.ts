import type { Lang } from '../i18n/LanguageContext';

export const DELIVERY_FEE_DT = 8;
export const FREE_DELIVERY_THRESHOLD_DT = 59;

export const TAPGO_CONTACT = {
  brand: 'TAPGO',
  cityRaw: {
    ar: 'سوسة',
    fr: 'SOUSSE',
  } as Record<Lang, string>,
  phoneRaw: '55843441',
  phoneDisplay: '55 843 441',
  phoneIntl: '+216 55 843 441',
  telHref: 'tel:+21655843441',
  whatsappHref: 'https://wa.me/21655843441',
  instagramHandle: '@tapgotn',
  instagramHref: 'https://www.instagram.com/tapgotn/',
};

export interface ProductVariant {
  id: string;
  label: Record<Lang, string>;
  image: string;
}

export interface ProductItem {
  id: 'a5-double' | 'google-stand' | 'social-stand' | 'keychain';
  code: string;
  priceDt: number;
  featured?: boolean;
  mostChosen?: boolean;
  freeDelivery?: boolean;
  primaryImage: string;
  variants: ProductVariant[];
  badge: Record<Lang, string>;
  tag?: Record<Lang, string>;
  name: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
  bullets: Record<Lang, string[]>;
  cta: Record<Lang, string>;
}

export interface PaidWorkItem {
  id: string;
  client: string;
  category: 'a5' | 'small';
  image: string;
  priceLabel: Record<Lang, string>;
  productType: Record<Lang, string>;
}

export const PRODUCTS: ProductItem[] = [
  // 1. ANCHOR FIRST (59 DT) — makes 39 DT feel effortless + triggers free delivery
  {
    id: 'a5-double',
    code: '01',
    priceDt: 59,
    featured: true,
    freeDelivery: true,
    primaryImage: '/assets/products/stand-a5-primary.jpg',
    variants: [
      { id: 'leader', label: { ar: 'Leader Gym', fr: 'Leader Gym' }, image: '/assets/products/stand-a5-primary.jpg' },
      { id: 'billionaire', label: { ar: 'Billionaire', fr: 'Billionaire' }, image: '/assets/work/work-billionaire-gym.jpg' },
      { id: 'bridge', label: { ar: 'Bridge Café', fr: 'Bridge Café' }, image: '/assets/products/stand-a5-alt.jpg' },
      { id: 'escape', label: { ar: 'Escape Room', fr: 'Escape Room' }, image: '/assets/work/work-escape-room-sousse.jpg' },
      { id: 'mizou', label: { ar: 'Mizou Phone', fr: 'Mizou Phone' }, image: '/assets/work/work-mizou-phone.jpg' },
    ],
    badge: {
      ar: 'A5 • Double NFC + QR',
      fr: 'A5 • DOUBLE NFC + QR',
    },
    tag: {
      ar: 'الأقوى',
      fr: 'LE COMPLET',
    },
    name: {
      ar: 'ستاند A5 مخصّص',
      fr: 'Grand Support A5',
    },
    shortDesc: {
      ar: 'لوغوك، تقييمات Google وحساباتك الكل — لوحة وحدة تقول كلش.',
      fr: 'Votre logo, vos avis Google, vos réseaux. Un seul panneau qui dit tout.',
    },
    bullets: {
      ar: ['توصيل هدية', 'لوغو محلك 100%'],
      fr: ['Livraison offerte', 'Design sur mesure'],
    },
    cta: {
      ar: 'نحب هذا — 59 د.ت',
      fr: 'JE LE PRENDS — 59 DT',
    },
  },
  // 2. THE ONE — MOST CHOSEN (39 DT)
  {
    id: 'google-stand',
    code: '02',
    priceDt: 39,
    mostChosen: true,
    primaryImage: '/assets/products/stand-google-primary-tight.jpg',
    variants: [
      { id: 'buystore', label: { ar: 'Google', fr: 'Google' }, image: '/assets/products/stand-google-primary-tight.jpg' },
      { id: 'labphone', label: { ar: 'LabPhone', fr: 'LabPhone' }, image: '/assets/products/stand-google-alt-tight.jpg' },
      { id: 'tektech', label: { ar: 'Tek Tech', fr: 'Tek Tech' }, image: '/assets/products/stand-duo-tek.jpg' },
      { id: 'junglevapes', label: { ar: 'Jungle Vapes', fr: 'Jungle Vapes' }, image: '/assets/work/work-jungle-vapes.jpg' },
    ],
    badge: {
      ar: 'تقييمات Google',
      fr: 'AVIS GOOGLE',
    },
    tag: {
      ar: 'الأكثر طلباً',
      fr: 'LE PLUS CHOISI',
    },
    name: {
      ar: 'ستاند Google NFC',
      fr: 'Support NFC Google',
    },
    shortDesc: {
      ar: 'زبونك يخلص ويمشي — وهذي تخليه يعطي رأيه قبل ما يخرج.',
      fr: 'Votre client paie et repart. Ce stand lui fait laisser un avis avant de sortir.',
    },
    bullets: {
      ar: ['لمسة وحدة → صفحة التقييم', '0.3 ثانية — iPhone و Android'],
      fr: ["UN TAP → LA FICHE D'AVIS", '0,3s — iPhone & Android'],
    },
    cta: {
      ar: 'نحب هذا — 39 د.ت',
      fr: 'JE LE PRENDS — 39 DT',
    },
  },
  // 3. SOCIAL STAND (39 DT)
  {
    id: 'social-stand',
    code: '03',
    priceDt: 39,
    primaryImage: '/assets/products/stand-social-primary-tight.jpg',
    variants: [
      { id: 'ig', label: { ar: 'IG', fr: 'IG' }, image: '/assets/products/stand-social-primary-tight.jpg' },
      { id: 'tiktok-fb', label: { ar: 'TikTok / FB', fr: 'TikTok / FB' }, image: '/assets/products/stand-social-alt-tight.jpg' },
      { id: 'goodvibes', label: { ar: 'Good Vibes', fr: 'Good Vibes' }, image: '/assets/products/stand-duo-vibes.jpg' },
    ],
    badge: {
      ar: 'سوشيال ميديا',
      fr: 'RÉSEAUX SOCIAUX',
    },
    tag: {
      ar: 'نفس التقنية',
      fr: 'MÊME TECH',
    },
    name: {
      ar: 'ستاند سوشيال NFC',
      fr: 'Support NFC Social',
    },
    shortDesc: {
      ar: 'لي يشوف ستاندك يولي فولوور — بلا ما تسأل حتى واحد.',
      fr: 'Tous ceux qui voient votre stand deviennent abonnés. Sans rien demander.',
    },
    bullets: {
      ar: ['إنستغرام / تيكتوك / فايسبوك'],
      fr: ['IG / TIKTOK / FB'],
    },
    cta: {
      ar: 'نحب هذا — 39 د.ت',
      fr: 'JE LE PRENDS — 39 DT',
    },
  },
  // 4. KEYCHAIN ENTRY (29 DT)
  {
    id: 'keychain',
    code: '04',
    priceDt: 29,
    primaryImage: '/assets/products/keychain-primary.webp',
    variants: [
      { id: 'ig-hand', label: { ar: 'IG', fr: 'IG' }, image: '/assets/products/keychain-primary.webp' },
      { id: 'wa-hand', label: { ar: 'WA', fr: 'WA' }, image: '/assets/products/keychain-alt.webp' },
      { id: 'ig-pink', label: { ar: 'IG وردي', fr: 'IG Rose' }, image: '/assets/products/keychain-ig-dark.webp' },
      { id: 'tiktok', label: { ar: 'TikTok', fr: 'TikTok' }, image: '/assets/products/keychain-tiktok-dark.webp' },
      { id: 'wa-green', label: { ar: 'WA أخضر', fr: 'WA Vert' }, image: '/assets/products/keychain-wa-dark.webp' },
      { id: 'fb', label: { ar: 'FB', fr: 'FB' }, image: '/assets/products/keychain-fb-dark.webp' },
    ],
    badge: {
      ar: 'محمولة',
      fr: 'NOMADE',
    },
    name: {
      ar: 'ميدالية NFC',
      fr: 'Porte-clés NFC',
    },
    shortDesc: {
      ar: 'حتى برّا المحل — لمسة وحدة تبارتاجي حسابك.',
      fr: 'Même hors de la boutique : un tap, et votre profil est partagé.',
    },
    bullets: {
      ar: ['تبدّل الرابط في أي وقت'],
      fr: ['Lien modifiable'],
    },
    cta: {
      ar: 'نحب هذه — 29 د.ت',
      fr: 'JE LE PRENDS — 29 DT',
    },
  },
];

export const PAID_WORKS: PaidWorkItem[] = [
  {
    id: 'billionaire-pub-gym',
    client: 'BILLIONAIRE PUB GYM',
    category: 'a5',
    image: '/assets/work/work-billionaire-gym.jpg',
    priceLabel: { ar: '59 د.ت', fr: '59 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR' },
  },
  {
    id: 'escape-room-sousse',
    client: 'ESCAPE ROOM SOUSSE',
    category: 'a5',
    image: '/assets/work/work-escape-room-sousse.jpg',
    priceLabel: { ar: '59 د.ت', fr: '59 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR' },
  },
  {
    id: 'k-pharma',
    client: 'K-PHARMA',
    category: 'a5',
    image: '/assets/work/work-kpharma.jpg',
    priceLabel: { ar: '59 د.ت', fr: '59 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR' },
  },
  {
    id: 'mizou-phone',
    client: 'MIZOU PHONE',
    category: 'a5',
    image: '/assets/work/work-mizou-phone.jpg',
    priceLabel: { ar: '59 د.ت', fr: '59 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR' },
  },
  {
    id: 'jungle-vapes',
    client: 'JUNGLE VAPES',
    category: 'a5',
    image: '/assets/work/work-jungle-vapes.jpg',
    priceLabel: { ar: '59 د.ت', fr: '59 DT' },
    productType: { ar: 'A5 • NFC + QR', fr: 'A5 • NFC + QR' },
  },
  {
    id: 'cm-house',
    client: 'C&M HOUSE',
    category: 'a5',
    image: '/assets/work/work-cm-house.jpg',
    priceLabel: { ar: '59 د.ت', fr: '59 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR' },
  },
  {
    id: 'candy-sucette',
    client: 'CANDY SUCETTE',
    category: 'a5',
    image: '/assets/work/work-candy-sucette.jpg',
    priceLabel: { ar: '59 د.ت', fr: '59 DT' },
    productType: { ar: 'A5 • NFC + QR', fr: 'A5 • NFC + QR' },
  },
  {
    id: 'inspiration-culture',
    client: 'INSPIRATION',
    category: 'a5',
    image: '/assets/work/work-inspiration-culture.jpg',
    priceLabel: { ar: '59 د.ت', fr: '59 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR' },
  },
  {
    id: 'tek-tech-store',
    client: 'TEK TECH STORE',
    category: 'small',
    image: '/assets/products/stand-duo-tek.jpg',
    priceLabel: { ar: '39 د.ت', fr: '39 DT' },
    productType: { ar: 'صغير NFC', fr: 'Compact NFC' },
  },
  {
    id: 'good-vibes',
    client: 'GOOD VIBES',
    category: 'small',
    image: '/assets/products/stand-duo-vibes.jpg',
    priceLabel: { ar: '39 د.ت', fr: '39 DT' },
    productType: { ar: 'صغير NFC', fr: 'Compact NFC' },
  },
];

export const SITE_COPY = {
  nav: {
    products: { ar: 'المنتجات', fr: 'Produits' },
    work: { ar: 'أعمالنا', fr: 'Réalisations' },
    delivery: { ar: 'التوصيل', fr: 'Livraison' },
    services: { ar: 'خدماتنا', fr: 'Services' },
    order: { ar: 'اطلب', fr: 'Commander' },
  },
  hero: {
    topBar: {
      ar: 'كل تونس — توصيل 8 د.ت',
      fr: 'Toute la Tunisie — livraison 8 DT',
    },
    marquee: {
      ar: 'ستاندات NFC • ميداليات • تصميم ومواقع',
      fr: 'SUPPORTS NFC • PORTE-CLÉS • DESIGN & WEB',
    },
    ctaProducts: {
      ar: 'شوف المنتجات',
      fr: 'VOIR LES PRODUITS',
    },
    ctaOrder: {
      ar: 'اطلب واتساب',
      fr: 'WHATSAPP',
    },
    scrollCue: {
      ar: '(انزل)',
      fr: '(SCROLL)',
    },
  },
  trustStrip: {
    items: [
      { ar: 'كل تونس — 8 د.ت، بلا استثناء', fr: 'Toute la Tunisie — 8 DT, sans exception' },
      { ar: 'خلّص كي توصلك', fr: 'Payez à la réception' },
      { ar: 'جاهز يخدم من الصندوق', fr: "Prêt à l'emploi" },
      { ar: 'يوصلك في 24–48 ساعة', fr: 'Chez vous en 24–48h' },
    ],
  },
  catalog: {
    indicator: '/01',
    label: { ar: 'المنتجات', fr: 'PRODUITS' },
    heading: {
      ar: 'اختيار واحد يكفي',
      fr: 'UN SEUL CHOIX SUFFIT',
    },
    subheading: {
      ar: 'كل وحدة تخدم علا روحها — اختار، وخلّص كي توصلك.',
      fr: 'Chaque pièce travaille seule — choisissez, payez à la réception.',
    },
    currency: { ar: 'د.ت', fr: 'DT' },
    freeShipTag: { ar: 'توصيل هدية', fr: 'LIVRAISON OFFERTE' },
    bundle: {
      badge: { ar: 'DUO', fr: 'DUO' },
      title: {
        ar: 'زوج ستاندات (Google + سوشيال)',
        fr: 'DUO GOOGLE + SOCIAL',
      },
      newPrice: { ar: '69 د.ت', fr: '69 DT' },
      oldPrice: { ar: 'بدل 78', fr: 'au lieu de 78' },
      savings: {
        ar: 'وفّر 9 د.ت — والتوصيل هدية',
        fr: 'Économisez 9 DT — livraison offerte',
      },
      note: {
        ar: 'التوصيل هدية إذا المجموع 59 د.ت+',
        fr: "Livraison offerte dès 59 DT d'achat",
      },
      cta: {
        ar: 'نحب الباك — 69 د.ت',
        fr: 'JE PRENDS LE DUO — 69 DT',
      },
    },
  },
  work: {
    indicator: '/02',
    label: { ar: 'أعمالنا', fr: 'RÉALISATIONS' },
    heading: {
      ar: 'شكون خدّى قبلك',
      fr: 'DÉJÀ CHEZ NOS CLIENTS',
    },
    subheading: {
      ar: 'صور حقيقية، من المحلات، بلا فلتر.',
      fr: 'Photos réelles, boutiques réelles, zéro filtre.',
    },
    filters: {
      all: { ar: 'الكل (10)', fr: 'Tout (10)' },
      a5: { ar: 'A5 — 59 د.ت (8)', fr: 'A5 — 59 DT (8)' },
      small: { ar: 'صغير — 39 د.ت (2)', fr: 'Compact — 39 DT (2)' },
    },
    orderSimilar: {
      ar: 'نحب مشروع كيف هذا',
      fr: 'JE VEUX LE MÊME',
    },
    closeModal: { ar: 'إغلاق', fr: 'Fermer' },
  },
  video: {
    indicator: '/03',
    label: { ar: 'فيديو NFC', fr: 'VIDÉO NFC' },
    heading: {
      ar: 'شوف بعينك',
      fr: 'VOYEZ PAR VOUS-MÊME',
    },
    line: {
      ar: 'قرّب التليفون — التقييم يفتح وحده.',
      fr: "Approchez le téléphone. L'avis s'ouvre tout seul.",
    },
    videoBadge: {
      ar: 'NFC • 0.3s',
      fr: 'NFC • 0,3s',
    },
  },
  services: {
    indicator: '/04',
    label: { ar: 'خدماتنا', fr: 'SERVICES' },
    heading: {
      ar: 'خدمة وحدة، نتيجة كاملة',
      fr: 'UN SERVICE, TOUT RÉGLÉ',
    },
    items: [
      {
        id: 'nfc',
        title: { ar: 'ستاندات NFC', fr: 'SUPPORTS NFC' },
        tag: { ar: 'من 29 د.ت', fr: 'DÈS 29 DT' },
        productId: 'google-stand',
      },
      {
        id: 'design',
        title: { ar: 'تصميم ولوغو', fr: 'DESIGN & LOGO' },
        tag: { ar: 'هوية محلك', fr: 'IDENTITÉ' },
        productId: 'custom-bundle',
      },
      {
        id: 'web',
        title: { ar: 'موقع ومينو', fr: 'SITE & MENU' },
        tag: { ar: 'ديجيتال', fr: 'DIGITAL' },
        productId: 'custom-bundle',
      },
      {
        id: 'systems',
        title: { ar: 'حجوزات واتساب', fr: 'SYSTÈMES' },
        tag: { ar: 'أوتوماتيك', fr: 'WHATSAPP' },
        productId: 'custom-bundle',
      },
    ],
  },
  finalCta: {
    heading: { ar: 'جاهز؟', fr: 'PRÊT ?' },
    line: {
      ar: 'اختار منتجك توّة — وخلّص كي يوصلك.',
      fr: 'Choisissez maintenant. Payez à la réception.',
    },
    button: {
      ar: 'اطلب واتساب',
      fr: 'COMMANDER SUR WHATSAPP',
    },
    microTrust: {
      ar: 'كل تونس — توصيل 8 د.ت — عند الاستلام',
      fr: 'Toute la Tunisie — 8 DT — à la réception',
    },
  },
  footer: {
    summary: {
      ar: 'سوسة • 55 843 441 • توصيل 8 د.ت',
      fr: 'SOUSSE • 55 843 441 • 8 DT',
    },
    devLabel: {
      ar: 'تطوير',
      fr: 'DEV BY',
    },
    devDomain: 'aziztounsi.me',
    devUrl: 'https://aziztounsi.me',
    backTop: { ar: 'فوق ↑', fr: 'HAUT ↑' },
  },
  drawer: {
    title: { ar: 'اطلب في دقيقة', fr: 'COMMANDER EN 1 MINUTE' },
    step1: { ar: '01 المنتج', fr: '01 PRODUIT' },
    step2: { ar: '02 اسم محلك', fr: '02 COMMERCE' },
    businessPlaceholder: { ar: 'اسم المحل', fr: 'Nom du commerce' },
    step3: { ar: '03 الولاية', fr: '03 VILLE' },
    cityPlaceholder: { ar: 'سوسة، تونس، صفاقس...', fr: 'Sousse, Tunis, Sfax...' },
    step4: { ar: '04 الرابط', fr: '04 LIEN' },
    notesPlaceholder: {
      ar: 'Google Maps أو Instagram',
      fr: 'Google Maps ou Instagram',
    },
    deliveryLine: {
      ar: 'توصيل 8 د.ت — هدية إذا المجموع 59 د.ت+',
      fr: 'Livraison 8 DT — offerte dès 59 DT',
    },
    summaryProduct: { ar: 'المنتج', fr: 'Produits' },
    summaryDelivery: { ar: 'التوصيل', fr: 'Livraison' },
    deliveryFree: { ar: 'هدية', fr: 'OFFERTE' },
    summaryTotal: { ar: 'المجموع', fr: 'Total' },
    whatsappCta: { ar: 'ابعث واتساب', fr: 'ENVOYER WHATSAPP' },
    callBtn: { ar: 'اتصل', fr: 'APPELER' },
  },
  preloader: {
    tag: { ar: 'TAPGO // سوسة', fr: 'TAPGO // SOUSSE' },
  },
};

export const ORDER_OPTIONS = [
  {
    id: 'a5-double',
    priceDt: 59,
    label: { ar: 'A5 مخصّص — 59 د.ت', fr: 'Grand A5 — 59 DT' },
  },
  {
    id: 'google-stand',
    priceDt: 39,
    label: { ar: 'Google — 39 د.ت', fr: 'Google — 39 DT' },
  },
  {
    id: 'social-stand',
    priceDt: 39,
    label: { ar: 'سوشيال — 39 د.ت', fr: 'Social — 39 DT' },
  },
  {
    id: 'duo-bundle',
    priceDt: 69,
    label: { ar: 'DUO (2) — 69 د.ت', fr: 'DUO (2) — 69 DT' },
  },
  {
    id: 'keychain',
    priceDt: 29,
    label: { ar: 'ميدالية — 29 د.ت', fr: 'Porte-clés — 29 DT' },
  },
  {
    id: 'custom-bundle',
    priceDt: 0,
    label: { ar: 'تصميم / ويب', fr: 'Design / Web' },
  },
] as const;

export const SOCIAL_STAND_PLATFORMS: Record<Lang, string[]> = {
  ar: ['IG', 'TikTok', 'FB'],
  fr: ['IG', 'TikTok', 'FB'],
};

export const KEYCHAIN_STYLES: Record<Lang, string[]> = {
  ar: ['IG', 'WA', 'TikTok', 'FB'],
  fr: ['IG', 'WA', 'TikTok', 'FB'],
};
