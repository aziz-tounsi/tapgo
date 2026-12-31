import type { Lang } from '../i18n/LanguageContext';

export const DELIVERY_FEE_DT = 8;

export const TAPGO_CONTACT = {
  brand: 'TAPGO',
  cityRaw: {
    ar: 'سوسة، تونس',
    fr: 'SOUSSE, TUNISIE',
    en: 'SOUSSE, TUNISIA',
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
  id: 'google-stand' | 'social-stand' | 'a5-double' | 'keychain';
  code: string;
  priceDt: number;
  featured?: boolean;
  primaryImage: string;
  secondaryImage: string;
  variants?: ProductVariant[];
  badge: Record<Lang, string>;
  sizeTag: Record<Lang, string>;
  name: Record<Lang, string>;
  shortDesc: Record<Lang, string>;
  exampleNote: Record<Lang, string>;
  specs: Record<Lang, string[]>;
  cta: Record<Lang, string>;
}

export interface PaidWorkItem {
  id: string;
  client: string;
  category: 'a5' | 'small';
  image: string;
  priceLabel: Record<Lang, string>;
  productType: Record<Lang, string>;
  sector: Record<Lang, string>;
  features: Record<Lang, string>;
}

export interface NfcSimMode {
  id: string;
  label: Record<Lang, string>;
  industryHint: Record<Lang, string>;
  headline: Record<Lang, string>;
  metric: Record<Lang, string>;
  actionLabel: Record<Lang, string>;
  payload: Record<Lang, string[]>;
}

export const PRODUCTS: ProductItem[] = [
  {
    id: 'google-stand',
    code: '01',
    priceDt: 35,
    primaryImage: '/assets/products/stand-google-primary.jpg',
    secondaryImage: '/assets/products/stand-google-alt.jpg',
    variants: [
      {
        id: 'buystore-google',
        label: { ar: 'buystore', fr: 'buystore', en: 'buystore' },
        image: '/assets/products/stand-google-primary.jpg',
      },
      {
        id: 'labphone-google',
        label: { ar: 'LabPhone', fr: 'LabPhone', en: 'LabPhone' },
        image: '/assets/products/stand-google-alt.jpg',
      },
    ],
    badge: {
      ar: 'تقييمات Google',
      fr: 'AVIS GOOGLE',
      en: 'GOOGLE REVIEWS',
    },
    sizeTag: {
      ar: 'صغير • نفس تقنية NFC',
      fr: 'COMPACT • TECH NFC',
      en: 'SMALL • SAME NFC TECH',
    },
    name: {
      ar: 'ستاند Google NFC',
      fr: 'Support NFC Google',
      en: 'NFC Google Stand',
    },
    shortDesc: {
      ar: 'قطعة مخصّصة لتقييمات Google فقط — لمسة وحدة تفتح صفحة الـ 5 نجوم.',
      fr: 'Dédié aux avis Google : un tap ouvre votre fiche 5 étoiles.',
      en: 'Built strictly for Google Reviews — one tap opens your 5-star popup.',
    },
    exampleNote: {
      ar: 'أمثلة حقيقية',
      fr: 'Exemples réels',
      en: 'Client examples',
    },
    specs: {
      ar: ['رابط Google Maps مباشر', 'قراءة فورية (0.3s) — iPhone و Android'],
      fr: ['Lien direct Google Avis', 'Scan 0,3s — iOS & Android'],
      en: ['Direct Google Review link', 'Instant 0.3s tap — iPhone & Android'],
    },
    cta: {
      ar: 'اطلب بـ 35 د.ت',
      fr: 'Commander — 35 DT',
      en: 'Order — 35 DT',
    },
  },
  {
    id: 'social-stand',
    code: '02',
    priceDt: 35,
    primaryImage: '/assets/products/stand-social-primary.jpg',
    secondaryImage: '/assets/products/stand-social-alt.jpg',
    variants: [
      {
        id: 'social-duo',
        label: { ar: 'Instagram', fr: 'Instagram', en: 'Instagram' },
        image: '/assets/products/stand-social-primary.jpg',
      },
      {
        id: 'social-trio',
        label: { ar: 'TikTok / FB', fr: 'TikTok / FB', en: 'TikTok / FB' },
        image: '/assets/products/stand-social-alt.jpg',
      },
    ],
    badge: {
      ar: 'سوشيال ميديا',
      fr: 'RÉSEAUX SOCIAUX',
      en: 'SOCIAL LINKS',
    },
    sizeTag: {
      ar: 'صغير • نفس تقنية NFC',
      fr: 'COMPACT • TECH NFC',
      en: 'SMALL • SAME NFC TECH',
    },
    name: {
      ar: 'ستاند سوشيال NFC',
      fr: 'Support NFC Social',
      en: 'NFC Social Stand',
    },
    shortDesc: {
      ar: 'قطعة مستقلة لإنستغرام، تيكتوك أو فايسبوك بنفس تقنية الـ NFC.',
      fr: 'Support distinct pour Instagram, TikTok ou Facebook — même puce NFC.',
      en: 'Separate stand for Instagram, TikTok, or Facebook using the same NFC tech.',
    },
    exampleNote: {
      ar: 'أمثلة السوشيال',
      fr: 'Exemples sociaux',
      en: 'Social examples',
    },
    specs: {
      ar: ['Instagram، TikTok، Facebook أو رابط شامل', 'نفس شريحة NFC السريعة'],
      fr: ['Instagram, TikTok, Facebook ou bio', 'Même technologie NFC sans app'],
      en: ['Instagram, TikTok, Facebook, or hub', 'Same instant 0.3s NFC chip'],
    },
    cta: {
      ar: 'اطلب بـ 35 د.ت',
      fr: 'Commander — 35 DT',
      en: 'Order — 35 DT',
    },
  },
  {
    id: 'a5-double',
    code: '03',
    priceDt: 60,
    featured: true,
    primaryImage: '/assets/products/stand-a5-primary.jpg',
    secondaryImage: '/assets/products/stand-a5-alt.jpg',
    variants: [
      {
        id: 'leader-gym',
        label: { ar: 'Leader Gym', fr: 'Leader Gym', en: 'Leader Gym' },
        image: '/assets/products/stand-a5-primary.jpg',
      },
      {
        id: 'bridge-cafe',
        label: { ar: 'Bridge Café', fr: 'Bridge Café', en: 'Bridge Café' },
        image: '/assets/products/stand-a5-alt.jpg',
      },
    ],
    badge: {
      ar: 'Double NFC + QR',
      fr: 'DOUBLE NFC & QR',
      en: 'DOUBLE NFC & QR',
    },
    sizeTag: {
      ar: 'مقاس A5 • تصميم خاص',
      fr: 'FORMAT A5 • SUR MESURE',
      en: 'BIG A5 • CUSTOM DESIGN',
    },
    name: {
      ar: 'ستاند A5 مخصّص',
      fr: 'Grand Support A5',
      en: 'Big A5 Custom Stand',
    },
    shortDesc: {
      ar: 'مقاس كبير بتصميم هويّتك، مع زوز شرائح NFC وزوز QR في لوحة وحدة.',
      fr: 'Grand format avec votre logo : 2 puces NFC + 2 QR codes sur mesure.',
      en: 'Large custom-branded board with Dual NFC + Dual QR in one display.',
    },
    exampleNote: {
      ar: 'تصاميم مخصّصة',
      fr: 'Créations sur mesure',
      en: 'Custom builds',
    },
    specs: {
      ar: ['Double NFC + Double QR مع بعضهم', 'تصميم كامل باللوغو وألوان محلك'],
      fr: ['Double NFC + Double QR combinés', 'Design 100% aux couleurs de votre marque'],
      en: ['Dual NFC + Dual QR (2 links)', '100% bespoke artwork for your brand'],
    },
    cta: {
      ar: 'اطلب بـ 60 د.ت',
      fr: 'Commander — 60 DT',
      en: 'Order — 60 DT',
    },
  },
  {
    id: 'keychain',
    code: '04',
    priceDt: 30,
    primaryImage: '/assets/products/keychain-primary.webp',
    secondaryImage: '/assets/products/keychain-alt.webp',
    variants: [
      {
        id: 'ig-warm',
        label: { ar: 'IG', fr: 'IG', en: 'IG' },
        image: '/assets/products/keychain-primary.webp',
      },
      {
        id: 'wa-warm',
        label: { ar: 'WA', fr: 'WA', en: 'WA' },
        image: '/assets/products/keychain-alt.webp',
      },
      {
        id: 'ig-pink',
        label: { ar: 'IG وردي', fr: 'IG Rose', en: 'IG Pink' },
        image: '/assets/products/keychain-ig.webp',
      },
      {
        id: 'tiktok',
        label: { ar: 'TikTok', fr: 'TikTok', en: 'TikTok' },
        image: '/assets/products/keychain-tiktok.webp',
      },
      {
        id: 'whatsapp',
        label: { ar: 'WA أخضر', fr: 'WA Vert', en: 'WA Green' },
        image: '/assets/products/keychain-wa.webp',
      },
      {
        id: 'facebook',
        label: { ar: 'FB', fr: 'FB', en: 'FB' },
        image: '/assets/products/keychain-fb.webp',
      },
    ],
    badge: {
      ar: 'NFC محمولة',
      fr: 'NOMADE',
      en: 'PORTABLE',
    },
    sizeTag: {
      ar: 'ميدالية مفاتيح NFC',
      fr: 'PORTE-CLÉS NFC',
      en: 'NFC KEYCHAIN',
    },
    name: {
      ar: 'ميدالية مفاتيح NFC',
      fr: 'Porte-clés NFC',
      en: 'Smart NFC Keychain',
    },
    shortDesc: {
      ar: 'تبارتاجي بيها حسابك أو واتسابك بلمسة على أي تليفون وين ما كنت.',
      fr: 'Partagez votre Instagram, WhatsApp ou contact en un tap partout.',
      en: 'Tap any phone from your keys to share IG, WhatsApp, or contact.',
    },
    exampleNote: {
      ar: 'الموديلات المتوفرة',
      fr: 'Modèles dispos',
      en: 'Styles available',
    },
    specs: {
      ar: ['تبدّل الرابط في أي وقت', 'خامة متينة مع حلقة معدنية'],
      fr: ['Lien modifiable à tout moment', 'Finition solide avec mousqueton métal'],
      en: ['Re-writable link anytime', 'Durable body + metal clasp'],
    },
    cta: {
      ar: 'اطلب بـ 30 د.ت',
      fr: 'Commander — 30 DT',
      en: 'Order — 30 DT',
    },
  },
];

export const PAID_WORKS: PaidWorkItem[] = [
  {
    id: 'billionaire-pub-gym',
    client: 'BILLIONAIRE PUB GYM',
    category: 'a5',
    image: '/assets/work/work-billionaire-gym.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR', en: 'A5 • Double NFC + QR' },
    sector: { ar: 'قاعة رياضة', fr: 'Salle de Sport', en: 'Fitness Club' },
    features: {
      ar: 'تصميم أسود وذهبي لـ Google + Instagram',
      fr: 'Design noir & or Google + Instagram',
      en: 'Black & gold Google + Instagram',
    },
  },
  {
    id: 'escape-room-sousse',
    client: 'ESCAPE ROOM SOUSSE',
    category: 'a5',
    image: '/assets/work/work-escape-room-sousse.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR', en: 'A5 • Double NFC + QR' },
    sector: { ar: 'ألعاب — سوسة', fr: 'Loisirs — Sousse', en: 'Games — Sousse' },
    features: {
      ar: 'Google + Instagram مخصّص',
      fr: 'Google + Instagram sur mesure',
      en: 'Custom Google + Instagram',
    },
  },
  {
    id: 'k-pharma',
    client: 'K-PHARMA',
    category: 'a5',
    image: '/assets/work/work-kpharma.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR', en: 'A5 • Double NFC + QR' },
    sector: { ar: 'شبه صيدلية', fr: 'Parapharmacie', en: 'Parapharmacy' },
    features: {
      ar: 'طلب أونلاين + Google',
      fr: 'Commande en ligne + Google',
      en: 'Online order + Google',
    },
  },
  {
    id: 'mizou-phone',
    client: 'MIZOU PHONE',
    category: 'a5',
    image: '/assets/work/work-mizou-phone.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR', en: 'A5 • Double NFC + QR' },
    sector: { ar: 'هواتف ذكية', fr: 'Smartphones', en: 'Smartphone Shop' },
    features: {
      ar: 'Instagram + TikTok مخصّص',
      fr: 'Instagram + TikTok personnalisé',
      en: 'Custom IG + TikTok',
    },
  },
  {
    id: 'jungle-vapes',
    client: 'JUNGLE VAPES',
    category: 'a5',
    image: '/assets/work/work-jungle-vapes.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'A5 • NFC + QR', fr: 'A5 • NFC + QR', en: 'A5 • NFC + QR' },
    sector: { ar: 'متجر مختص', fr: 'Boutique', en: 'Retail Store' },
    features: {
      ar: 'تقييمات Google باللوغو',
      fr: 'Avis Google avec logo',
      en: 'Branded Google Reviews',
    },
  },
  {
    id: 'cm-house',
    client: 'C&M HOUSE',
    category: 'a5',
    image: '/assets/work/work-cm-house.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR', en: 'A5 • Double NFC + QR' },
    sector: { ar: 'إكسسوارات هواتف', fr: 'Téléphonie', en: 'Mobile Gear' },
    features: {
      ar: 'قاعدة شفّافة IG + TikTok',
      fr: 'Base cristal IG + TikTok',
      en: 'Clear base IG + TikTok',
    },
  },
  {
    id: 'candy-sucette',
    client: 'CANDY SUCETTE',
    category: 'a5',
    image: '/assets/work/work-candy-sucette.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'A5 • NFC + QR', fr: 'A5 • NFC + QR', en: 'A5 • NFC + QR' },
    sector: { ar: 'حلويات وهدايا', fr: 'Confiserie', en: 'Sweets & Gifts' },
    features: {
      ar: 'تصميم وردي لـ Instagram',
      fr: 'Design rose pour Instagram',
      en: 'Pink custom IG display',
    },
  },
  {
    id: 'inspiration-culture',
    client: 'INSPIRATION',
    category: 'a5',
    image: '/assets/work/work-inspiration-culture.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'A5 • Double NFC + QR', fr: 'A5 • Double NFC + QR', en: 'A5 • Double NFC + QR' },
    sector: { ar: 'ثقافة وفنون', fr: 'Culture & Café', en: 'Arts & Café' },
    features: {
      ar: 'رسوم فنية لـ Google + IG',
      fr: 'Illustration Google + IG',
      en: 'Illustrated Google + IG',
    },
  },
  {
    id: 'tek-tech-store',
    client: 'TEK TECH STORE',
    category: 'small',
    image: '/assets/work/work-tek-tech.jpg',
    priceLabel: { ar: '35 د.ت', fr: '35 DT', en: '35 DT' },
    productType: { ar: 'ثنائي صغير NFC', fr: 'Duo Compact NFC', en: 'Small NFC Duo' },
    sector: { ar: 'تك وإكسسوارات', fr: 'Tech Store', en: 'Tech Store' },
    features: {
      ar: 'ستاند Google + ستاند سوشيال',
      fr: 'Support Google + Social',
      en: 'Google + Social stands',
    },
  },
  {
    id: 'good-vibes',
    client: 'GOOD VIBES',
    category: 'small',
    image: '/assets/work/work-good-vibes.jpg',
    priceLabel: { ar: '35 د.ت', fr: '35 DT', en: '35 DT' },
    productType: { ar: 'ثنائي صغير NFC', fr: 'Duo Compact NFC', en: 'Small NFC Duo' },
    sector: { ar: 'كافيه وسويتس', fr: 'Café & Sweets', en: 'Café & Sweets' },
    features: {
      ar: 'ستاند Google + ستاند سوشيال',
      fr: 'Support Google + Social',
      en: 'Google + Social stands',
    },
  },
];

export const SITE_COPY = {
  nav: {
    products: { ar: 'المنتجات', fr: 'Produits', en: 'Products' },
    work: { ar: 'أعمالنا', fr: 'Réalisations', en: 'Work' },
    delivery: { ar: 'التوصيل', fr: 'Livraison', en: 'Delivery' },
    demo: { ar: 'فيديو NFC', fr: 'Vidéo NFC', en: 'NFC Video' },
    services: { ar: 'خدماتنا', fr: 'Services', en: 'Services' },
    order: { ar: 'اطلب', fr: 'Commander', en: 'Order' },
  },
  hero: {
    deliveryBadge: {
      ar: 'توصيل كامل تونس +8 د.ت',
      fr: 'LIVRAISON TUNISIE : 8 DT',
      en: 'TUNISIA DELIVERY: 8 DT',
    },
    scream: {
      ar: 'ستاندات NFC • ميداليات ذكيّة • تصميم ومواقع',
      fr: 'SUPPORTS NFC • PORTE-CLÉS • DESIGN & WEB',
      en: 'NFC STANDS • KEYCHAINS • DESIGN & WEB',
    },
    ctaProducts: {
      ar: 'المنتجات (من 30 د.ت)',
      fr: 'PRODUITS (DÈS 30 DT)',
      en: 'PRODUCTS (30+ DT)',
    },
    ctaOrder: {
      ar: 'اطلب واتساب',
      fr: 'WHATSAPP',
      en: 'WHATSAPP',
    },
    scrollCue: {
      ar: '(انزل)',
      fr: '(SCROLL)',
      en: '(SCROLL)',
    },
    telLabel: {
      ar: 'تلفون',
      fr: 'TÉL',
      en: 'TEL',
    },
  },
  delivery: {
    badge: {
      ar: 'توصيل كامل تونس — 8 د.ت',
      fr: 'LIVRAISON TUNISIE — 8 DT',
      en: 'TUNISIA DELIVERY — 8 DT',
    },
    headline: {
      ar: 'نوصّلو لكل ولايات تونس بـ +8 د.ت فقط.',
      fr: 'Livraison partout en Tunisie à 8 DT.',
      en: 'Flat 8 DT delivery across all 24 Tunisian governorates.',
    },
    pillars: [
      {
        code: '01',
        title: { ar: '24 ولاية', fr: '24 Gouvernorats', en: 'All 24 Cities' },
        desc: {
          ar: 'إرسال سريع من سوسة لكل تونس.',
          fr: 'Envoi rapide depuis Sousse.',
          en: 'Fast dispatch from Sousse.',
        },
      },
      {
        code: '02',
        title: { ar: 'عند الاستلام', fr: 'À la livraison', en: 'Cash on Delivery' },
        desc: {
          ar: 'تخلّص كي تستلم طلبيتك.',
          fr: 'Paiement en espèces à réception.',
          en: 'Pay when your order arrives.',
        },
      },
      {
        code: '03',
        title: { ar: 'حاضر للخدمة', fr: 'Prêt à scanner', en: 'Ready to Tap' },
        desc: {
          ar: 'تصميم وبرمجة NFC مسبقة.',
          fr: 'Design & puce NFC inclus.',
          en: 'Pre-programmed & customized.',
        },
      },
      {
        code: '04',
        title: { ar: '24–48 ساعة', fr: '24–48h', en: '24–48h Ready' },
        desc: {
          ar: 'تحضير سريع وتشطيب نظيف.',
          fr: 'Production et finition soignées.',
          en: 'Fast production & clean finish.',
        },
      },
    ],
  },
  catalog: {
    indicator: '/02',
    label: { ar: 'المنتجات', fr: 'PRODUITS', en: 'PRODUCTS' },
    kicker: {
      ar: 'توصيل لكل تونس +8 د.ت',
      fr: 'LIVRAISON TUNISIE +8 DT',
      en: '+8 DT DELIVERY TUNISIA',
    },
    heading: {
      ar: 'تشكيلة TapGo NFC',
      fr: 'Supports & Porte-clés NFC',
      en: 'NFC Hardware Store',
    },
    subheading: {
      ar: 'ستاند Google (35 د.ت) وستاند السوشيال (35 د.ت) قطعتين منفصلتين بنفس تقنية الـ NFC، مع الحجم الكبير A5 (60 د.ت) والميدالية (30 د.ت).',
      fr: 'Google (35 DT) et Social (35 DT) sont deux produits séparés avec la même tech NFC, plus le A5 (60 DT) et le porte-clés (30 DT).',
      en: 'Google (35 DT) and Social (35 DT) are two distinct items sharing the same NFC tech — plus Big A5 (60 DT) and Keychain (30 DT).',
    },
    deliveryPill: { ar: '+8 د.ت توصيل', fr: '+8 DT livraison', en: '+8 DT delivery' },
    currency: { ar: 'د.ت', fr: 'DT', en: 'DT' },
  },
  work: {
    indicator: '/03',
    label: { ar: 'أعمالنا', fr: 'RÉALISATIONS', en: 'OUR WORK' },
    kicker: { ar: 'طلبات مسلّمة', fr: 'CLIENTS LIVRÉS', en: 'PAID CLIENT WORK' },
    heading: {
      ar: 'أعمال حقيقية عند حرفائنا',
      fr: 'Chez nos vrais clients',
      en: 'Real Client Installations',
    },
    subheading: {
      ar: 'صور حقيقية فوق الكونتوار — اضغط للتكبير.',
      fr: 'Photos réelles en boutique — cliquez pour zoomer.',
      en: 'Real counter photos — tap any card to zoom.',
    },
    filters: {
      all: { ar: 'الكل (10)', fr: 'Tout (10)', en: 'All (10)' },
      a5: { ar: 'A5 — 60 د.ت (8)', fr: 'A5 — 60 DT (8)', en: 'A5 — 60 DT (8)' },
      small: { ar: 'صغير — 35 د.ت (2)', fr: 'Compact — 35 DT (2)', en: 'Small — 35 DT (2)' },
    },
    orderSimilar: {
      ar: 'اطلب واحد كيفو',
      fr: 'Commander similaire',
      en: 'Order Similar',
    },
    closeModal: { ar: 'إغلاق', fr: 'Fermer', en: 'Close' },
  },
  manifesto: {
    indicator: '/04',
    label: { ar: 'فيديو NFC', fr: 'VIDÉO NFC', en: 'NFC VIDEO' },
    kicker: {
      ar: 'تشغيل تلقائي • بدون صوت',
      fr: 'BOUCLE AUTO • SANS SON',
      en: 'AUTO-LOOP • MUTED',
    },
    statement: {
      ar: 'تقرّب التليفون من كارت Google، تتحل صفحة التقييم 5 نجوم مباشرة بلا تطبيق.',
      fr: "Approchez le téléphone de la carte Google : la page d'avis 5 étoiles s'ouvre immédiatement.",
      en: 'Tap a phone near the Google NFC card — the 5-star review popup launches immediately.',
    },
    videoBadge: {
      ar: 'تجربة حقيقية • NFC',
      fr: 'DÉMO RÉELLE • NFC',
      en: 'LIVE NFC • MUTED',
    },
    videoCaption: {
      ar: 'لمسة وحدة → نافذة Google Review تفتح طول.',
      fr: 'Un tap → la fiche Google Avis s’ouvre instantanément.',
      en: 'One tap → Google Review page opens on screen.',
    },
    reelTitle: { ar: 'جرّب المحاكي', fr: 'SIMULATEUR', en: 'SIMULATOR' },
    reelYears: { ar: '(NFC + QR)', fr: '(NFC + QR)', en: '(NFC + QR)' },
    reelHint: {
      ar: 'اضغط باش تجرب لمسة الـ NFC حسب نوع المنتج.',
      fr: 'Cliquez pour tester le fonctionnement par produit.',
      en: 'Click to simulate NFC taps by product type.',
    },
    reelCta: { ar: 'جرّب اللمسة', fr: 'TESTER', en: 'TEST TAP' },
  },
  services: {
    indicator: '/05',
    label: { ar: 'خدمات أخرى', fr: 'AUTRES SERVICES', en: 'MORE SERVICES' },
    kicker: {
      ar: 'هاردوير + تصميم + ويب',
      fr: 'NFC + DESIGN + WEB',
      en: 'NFC + DESIGN + WEB',
    },
    words: [
      {
        word: { ar: 'ستاندات NFC', fr: 'SUPPORTS NFC', en: 'NFC STANDS' },
        sub: {
          ar: 'Google (35 د.ت) • Social (35 د.ت) • A5 (60 د.ت) • ميدالية (30 د.ت)',
          fr: 'Google 35 DT • Social 35 DT • A5 60 DT • Porte-clés 30 DT',
          en: 'Google 35 DT • Social 35 DT • A5 60 DT • Keychain 30 DT',
        },
      },
      {
        word: { ar: 'تصميم وهويّة', fr: 'BRAND DESIGN', en: 'BRANDING' },
        sub: {
          ar: 'لوغو، باكدجينغ، وتصاميم سوشيال ميديا.',
          fr: 'Logos, packaging et visuels pro.',
          en: 'Logos, packaging & high-impact visuals.',
        },
      },
      {
        word: { ar: 'مواقع ومينو', fr: 'SITES & MENUS', en: 'WEBSITES' },
        sub: {
          ar: 'مواقع سريعة ومينو ديجيتال للمحلات.',
          fr: 'Sites vitrines et menus digitaux.',
          en: 'Fast custom websites & digital menus.',
        },
      },
      {
        word: { ar: 'أنظمة خاصة', fr: 'SYSTÈMES', en: 'SYSTEMS' },
        sub: {
          ar: 'حجوزات وطلبات مربوطة بالواتساب.',
          fr: 'Réservations et tunnels WhatsApp.',
          en: 'Booking flows & WhatsApp automation.',
        },
      },
    ],
  },
  base: {
    label: { ar: 'سوسة، تونس', fr: 'TAPGO HQ', en: 'TAPGO HQ' },
    headline: {
      ar: 'من سوسة لكل تونس بـ +8 د.ت توصيل.',
      fr: 'Basés à Sousse — livraison 8 DT partout en Tunisie.',
      en: 'Based in Sousse — 8 DT delivery across Tunisia.',
    },
    pillars: [
      {
        code: '01',
        title: { ar: 'تقييمات ومتابعين', fr: 'AVIS & ABONNÉS', en: 'REVIEWS & GROWTH' },
        detail: {
          ar: 'حوّل كل زبون لتقييم 5 نجوم أو متابع جديد.',
          fr: 'Chaque client devient un avis ou un abonné.',
          en: 'Turn counter traffic into reviews & followers.',
        },
      },
      {
        code: '02',
        title: { ar: 'تصميم خاص بيك', fr: 'DESIGN SUR MESURE', en: 'CUSTOM DESIGN' },
        detail: {
          ar: 'اللوغو والألوان متاع محلك على لوحة A5.',
          fr: 'Votre logo et vos couleurs sur mesure.',
          en: 'Your logo and colors tailored on A5.',
        },
      },
      {
        code: '03',
        title: { ar: 'توصيل 8 د.ت', fr: 'LIVRAISON 8 DT', en: '8 DT DELIVERY' },
        detail: {
          ar: 'كل الـ 24 ولاية والدفع عند الاستلام.',
          fr: '24 gouvernorats, paiement à la réception.',
          en: 'All 24 governorates, cash on delivery.',
        },
      },
    ],
  },
  footer: {
    index: '/06',
    label: { ar: 'اطلب توّة', fr: 'CONTACT', en: 'CONTACT' },
    directLine: { ar: 'مباشر', fr: 'DIRECT', en: 'DIRECT' },
    statement1: { ar: 'جاهز للطلب؟', fr: 'Prêt à commander ?', en: 'Ready to order?' },
    statement2: { ar: 'ابعثلنا على الواتساب توّة.', fr: 'Contactez-nous sur WhatsApp.', en: 'Message us on WhatsApp.' },
    sendTarget: { ar: 'اطلب من هنا ←', fr: 'COMMANDER →', en: 'ORDER NOW →' },
    backTop: { ar: 'فوق ↑', fr: 'HAUT ↑', en: 'TOP ↑' },
    creditsBrand: { ar: 'TAPGO', fr: 'TAPGO', en: 'TAPGO' },
    creditsCity: {
      ar: 'سوسة • توصيل 8 د.ت • 55 843 441',
      fr: 'SOUSSE • LIVRAISON 8 DT • 55 843 441',
      en: 'SOUSSE • 8 DT DELIVERY • 55 843 441',
    },
  },
  sim: {
    badge: { ar: 'تجربة NFC // 0.3s', fr: 'DÉMO NFC // 0,3s', en: 'LIVE NFC // 0.3s' },
    title: { ar: 'جرّب اللمسة', fr: 'TESTEZ LE TAP', en: 'TEST THE TAP' },
    tapPrompt: {
      ar: 'اضغط على البطاقة',
      fr: 'CLIQUEZ SUR LA CARTE',
      en: 'CLICK CARD TO TAP',
    },
    deployBtn: {
      ar: 'اطلب هذا المنتج',
      fr: 'COMMANDER CE PRODUIT',
      en: 'ORDER THIS ITEM',
    },
    modes: [
      {
        id: 'google',
        label: { ar: 'Google (35 د.ت)', fr: 'Google (35 DT)', en: 'Google (35 DT)' },
        industryHint: { ar: 'تقييمات 5 نجوم', fr: 'Avis 5 étoiles', en: '5-Star Reviews' },
        headline: {
          ar: 'لمسة → صفحة تقييم Google تفتح طول',
          fr: 'UN TAP → AVIS GOOGLE EN 1 SECONDE',
          en: 'ONE TAP → GOOGLE REVIEW OPENS',
        },
        metric: { ar: '0.3s', fr: '0,3s', en: '0.3s' },
        actionLabel: { ar: 'بدون تطبيق', fr: 'SANS APP', en: 'NO APP' },
        payload: {
          ar: [
            'يفتح رابط التقييم مباشرة على iPhone و Android',
            'قطعة منفصلة بـ 35 د.ت بنفس تقنية الـ NFC',
          ],
          fr: [
            'Ouvre votre lien Google Avis sur iOS & Android',
            'Produit dédié à 35 DT, même technologie NFC',
          ],
          en: [
            'Launches Google Review directly on iOS & Android',
            'Dedicated 35 DT item with the same NFC chip',
          ],
        },
      },
      {
        id: 'social',
        label: { ar: 'سوشيال (35 د.ت)', fr: 'Social (35 DT)', en: 'Social (35 DT)' },
        industryHint: { ar: 'إنستغرام / تيكتوك', fr: 'IG / TikTok / FB', en: 'IG / TikTok / FB' },
        headline: {
          ar: 'لمسة → بروفايلك يفتح طول للمتابعة',
          fr: 'UN TAP → VOTRE PAGE SOCIALE S’OUVRE',
          en: 'ONE TAP → SOCIAL PROFILE OPENS',
        },
        metric: { ar: 'نفس التقنية', fr: 'MÊME TECH', en: 'SAME TECH' },
        actionLabel: { ar: 'سوشيال', fr: 'RÉSEAUX', en: 'SOCIAL' },
        payload: {
          ar: [
            'قطعة مستقلة عن Google وموجّهة لزيادة المتابعين',
            '35 د.ت للقطعة، أو مدمجة في ستاند A5 (60 د.ت)',
          ],
          fr: [
            'Objet distinct dédié à vos réseaux sociaux',
            '35 DT seul, ou combiné dans le format A5 (60 DT)',
          ],
          en: [
            'Separate product focused strictly on social follows',
            '35 DT standalone or paired inside Big A5 (60 DT)',
          ],
        },
      },
      {
        id: 'keychain',
        label: { ar: 'ميدالية (30 د.ت)', fr: 'Clé NFC (30 DT)', en: 'Keychain (30 DT)' },
        industryHint: { ar: 'دايماً معاك', fr: 'Toujours sur vous', en: 'On your keys' },
        headline: {
          ar: 'لمسة من مفاتيحك → تبارتاجي حسابك',
          fr: 'UN TAP → PARTAGE INSTANTANÉ',
          en: 'TAP KEYCHAIN → SHARE INSTANTLY',
        },
        metric: { ar: '30 د.ت', fr: '30 DT', en: '30 DT' },
        actionLabel: { ar: 'رابط متجدّد', fr: 'MODIFIABLE', en: 'DYNAMIC' },
        payload: {
          ar: [
            'تبارتاجي Instagram، WhatsApp أو رقمك في ثانية',
            'تبدّل الرابط في أي وقت',
          ],
          fr: [
            'Partage Instagram, WhatsApp ou contact en 1 tap',
            'Lien modifiable à tout moment',
          ],
          en: [
            'Shares Instagram, WhatsApp, or contact instantly',
            'Re-writable link anytime',
          ],
        },
      },
    ] as NfcSimMode[],
  },
  drawer: {
    kicker: { ar: 'سوسة // توصيل كل تونس 8 د.ت', fr: 'SOUSSE // LIVRAISON 8 DT', en: 'SOUSSE // 8 DT DELIVERY' },
    title: { ar: 'أطلب توّة', fr: 'COMMANDER', en: 'QUICK ORDER' },
    sub: {
      ar: 'اختار المنتج والكمية وتبعث الطلبية على واتساب:',
      fr: 'Choisissez votre produit et envoyez sur WhatsApp :',
      en: 'Pick your product & send cleanly on WhatsApp:',
    },
    step1: { ar: '01 / المنتج', fr: '01 / PRODUIT', en: '01 / PRODUCT' },
    qtyLabel: { ar: 'الكمية', fr: 'QTÉ', en: 'QTY' },
    variantLabel: { ar: 'الموديل', fr: 'MODÈLE', en: 'STYLE' },
    step2: { ar: '02 / اسم المحل', fr: '02 / NOM COMMERCE', en: '02 / BUSINESS NAME' },
    businessPlaceholder: { ar: 'اسم المحل أو البراند', fr: 'Nom du commerce', en: 'Shop or brand name' },
    cityLabel: { ar: '03 / الولاية والعنوان (+8 د.ت توصيل)', fr: '03 / VILLE & ADRESSE (+8 DT)', en: '03 / CITY & ADDRESS (+8 DT)' },
    cityPlaceholder: { ar: 'سوسة، تونس، صفاقس...', fr: 'Sousse, Tunis, Sfax...', en: 'Sousse, Tunis, Sfax...' },
    step4: { ar: '04 / الرابط أو ملاحظة', fr: '04 / LIENS / NOTES', en: '04 / LINK / NOTES' },
    notesPlaceholder: {
      ar: 'رابط Google أو اسم حسابك على Instagram/TikTok...',
      fr: 'Lien Google ou compte Instagram/TikTok...',
      en: 'Google link or Instagram/TikTok handle...',
    },
    summaryProduct: { ar: 'المنتج', fr: 'Sous-total', en: 'Subtotal' },
    summaryDelivery: { ar: 'التوصيل (كل تونس)', fr: 'Livraison (Tunisie)', en: 'Delivery (Tunisia)' },
    summaryTotal: { ar: 'المجموع', fr: 'Total', en: 'Total' },
    whatsappCta: { ar: 'ابعث على واتساب', fr: 'ENVOYER WHATSAPP', en: 'SEND WHATSAPP' },
    callBtn: { ar: 'اتصل', fr: 'APPELER', en: 'CALL' },
    copyBtn: { ar: 'نسخ', fr: 'COPIER', en: 'COPY' },
    copiedBtn: { ar: 'تم النسخ', fr: 'COPIÉ', en: 'COPIED' },
  },
  preloader: {
    tag: { ar: 'TAPGO // سوسة', fr: 'TAPGO // SOUSSE', en: 'TAPGO // SOUSSE' },
    sub: { ar: 'تحميل', fr: 'CHARGEMENT', en: 'LOADING' },
  },
};

export const ORDER_OPTIONS = [
  {
    id: 'google-stand',
    priceDt: 35,
    label: { ar: 'ستاند Google NFC — 35 د.ت', fr: 'Google NFC — 35 DT', en: 'Google NFC — 35 DT' },
  },
  {
    id: 'social-stand',
    priceDt: 35,
    label: { ar: 'ستاند سوشيال NFC — 35 د.ت', fr: 'Social NFC — 35 DT', en: 'Social NFC — 35 DT' },
  },
  {
    id: 'a5-double',
    priceDt: 60,
    label: { ar: 'ستاند A5 Double NFC+QR — 60 د.ت', fr: 'A5 Double NFC+QR — 60 DT', en: 'A5 Double NFC+QR — 60 DT' },
  },
  {
    id: 'keychain',
    priceDt: 30,
    label: { ar: 'ميدالية NFC — 30 د.ت', fr: 'Porte-clés NFC — 30 DT', en: 'NFC Keychain — 30 DT' },
  },
  {
    id: 'custom-bundle',
    priceDt: 0,
    label: { ar: 'موقع / تصميم / باك', fr: 'Site / Design / Pack', en: 'Web / Design / Pack' },
  },
] as const;

export const SOCIAL_STAND_PLATFORMS: Record<Lang, string[]> = {
  ar: ['Instagram', 'TikTok', 'Facebook', 'WhatsApp', 'رابط شامل'],
  fr: ['Instagram', 'TikTok', 'Facebook', 'WhatsApp', 'Multi-liens'],
  en: ['Instagram', 'TikTok', 'Facebook', 'WhatsApp', 'All-in-One'],
};

export const KEYCHAIN_STYLES: Record<Lang, string[]> = {
  ar: ['Instagram', 'WhatsApp', 'TikTok', 'Facebook', 'مخصّص'],
  fr: ['Instagram', 'WhatsApp', 'TikTok', 'Facebook', 'Perso'],
  en: ['Instagram', 'WhatsApp', 'TikTok', 'Facebook', 'Custom'],
};

export const A5_COMBO_PRESETS: Record<Lang, string[]> = {
  ar: ['Google + Instagram', 'Google + TikTok', 'Menu + Google', 'WhatsApp + Social'],
  fr: ['Google + Instagram', 'Google + TikTok', 'Menu + Google', 'WhatsApp + Social'],
  en: ['Google + Instagram', 'Google + TikTok', 'Menu + Google', 'WhatsApp + Social'],
};
