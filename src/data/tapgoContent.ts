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
        label: { ar: 'نموذج: buystore', fr: 'Exemple : buystore', en: 'Ex: buystore' },
        image: '/assets/products/stand-google-primary.jpg',
      },
      {
        id: 'labphone-google',
        label: { ar: 'نموذج: LabPhone', fr: 'Exemple : LabPhone', en: 'Ex: LabPhone' },
        image: '/assets/products/stand-google-alt.jpg',
      },
    ],
    badge: {
      ar: 'الأكثر طلباً',
      fr: 'AVIS GOOGLE',
      en: 'GOOGLE REVIEWS',
    },
    sizeTag: {
      ar: 'المقاس الصغير • نفس تقنية NFC',
      fr: 'FORMAT COMPACT • MÊME TECH NFC',
      en: 'SMALL STAND • SAME NFC TECH',
    },
    name: {
      ar: 'ستاند NFC لتقييمات Google',
      fr: 'Support NFC — Avis Google',
      en: 'NFC Google Review Stand',
    },
    shortDesc: {
      ar: 'قطعة مخصّصة لتقييمات Google فقط بنفس تقنية الـ NFC السريعة. تتحط قدّام الكاس: الحريف يقرّب تليفونو تفتح نافذة الـ 5 نجوم متاع محلك مباشرة.',
      fr: "Objet dédié uniquement aux avis Google, propulsé par la même puce NFC instantanée. Posé près de la caisse, un geste ouvre directement la fenêtre 5 étoiles de votre fiche.",
      en: 'Dedicated solely to Google Reviews using the exact same instant NFC technology. Set it by your register — one tap opens your 5-star Google Review popup directly.',
    },
    exampleNote: {
      ar: 'صور حقيقية من محلات حرفائنا',
      fr: 'Exemples réels chez nos clients',
      en: 'Real client counter examples',
    },
    specs: {
      ar: [
        'مخصّص لرابط تقييم Google Maps متاع محلك فقط',
        'نفس شريحة NFC السريعة (0.3 ثانية، iPhone و Android)',
        'أكريليك شفاف ومرتّب بحجم مدمج للكونتوار',
      ],
      fr: [
        'Programmé uniquement sur votre lien d’avis Google',
        'Même puce NFC haute sensibilité (0,3s sur iOS & Android)',
        'Acrylique cristal compact, discret et stable sur comptoir',
      ],
      en: [
        'Dedicated directly to your Google Maps review link',
        'Same high-speed 0.3s NFC chip (iPhone & Android)',
        'Clean crystal-acrylic compact footprint for checkout desks',
      ],
    },
    cta: {
      ar: 'اطلب Google Stand — 35 د.ت',
      fr: 'Commander Google — 35 DT',
      en: 'Order Google Stand — 35 DT',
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
        label: { ar: 'إنستغرام / سوشيال', fr: 'Instagram / Social', en: 'IG / Social' },
        image: '/assets/products/stand-social-primary.jpg',
      },
      {
        id: 'social-trio',
        label: { ar: 'تيكتوك / فايسبوك', fr: 'TikTok / Facebook', en: 'TikTok / FB' },
        image: '/assets/products/stand-social-alt.jpg',
      },
    ],
    badge: {
      ar: 'سوشيال ميديا',
      fr: 'RÉSEAUX SOCIAUX',
      en: 'SOCIAL LINKS',
    },
    sizeTag: {
      ar: 'المقاس الصغير • نفس تقنية NFC',
      fr: 'FORMAT COMPACT • MÊME TECH NFC',
      en: 'SMALL STAND • SAME NFC TECH',
    },
    name: {
      ar: 'ستاند NFC لروابط السوشيال ميديا',
      fr: 'Support NFC — Réseaux Sociaux',
      en: 'NFC Social Media Link Stand',
    },
    shortDesc: {
      ar: 'قطعة مستقلة مخصّصة لروابط السوشيال ميديا (إنستغرام، تيكتوك، فايسبوك أو صفحة روابط). تشتغل بنفس تقنية الـ NFC السريعة باش تزيد متابعينك من زوار المحل.',
      fr: "Support indépendant dédié à vos réseaux sociaux (Instagram, TikTok, Facebook ou lien bio), équipé de la même technologie NFC pour transformer vos visiteurs en abonnés.",
      en: 'Separate object built specifically for your social links (Instagram, TikTok, Facebook, or Linktree). Powered by the same 0.3s NFC chip to turn walk-ins into followers.',
    },
    exampleNote: {
      ar: 'نماذج حقيقية لستاندات السوشيال',
      fr: 'Exemples réels réseaux sociaux',
      en: 'Real social link stand examples',
    },
    specs: {
      ar: [
        'مخصّص لإنستغرام، تيكتوك، فايسبوك أو صفحة السوشيال كاملة',
        'نفس شريحة NFC السريعة — يفتح الصفحة بلا بحث ولا كتابة',
        'حجم مدمج يتحط بجنب الكاس أو فوق الطاولات',
      ],
      fr: [
        'Au choix : Instagram, TikTok, Facebook ou multi-liens',
        'Même technologie NFC sans app — ouverture instantanée',
        'Format compact propre pour caisse, table ou vitrine',
      ],
      en: [
        'Programmed for Instagram, TikTok, Facebook, or link hub',
        'Same instant NFC hardware — zero typing or username search',
        'Compact crystal-acrylic stand for counters & tables',
      ],
    },
    cta: {
      ar: 'اطلب Social Stand — 35 د.ت',
      fr: 'Commander Social — 35 DT',
      en: 'Order Social Stand — 35 DT',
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
        label: { ar: 'نموذج 1: Leader Gym', fr: 'Modèle 1 : Leader Gym', en: 'Ex 1: Leader Gym' },
        image: '/assets/products/stand-a5-primary.jpg',
      },
      {
        id: 'bridge-cafe',
        label: { ar: 'نموذج 2: Bridge Café', fr: 'Modèle 2 : Bridge Café', en: 'Ex 2: Bridge Café' },
        image: '/assets/products/stand-a5-alt.jpg',
      },
    ],
    badge: {
      ar: 'Double NFC + QR • تصميم خاص',
      fr: 'DOUBLE NFC & QR • SUR MESURE',
      en: 'DOUBLE NFC & QR • CUSTOM',
    },
    sizeTag: {
      ar: 'مقاس كبير A5 • تصميم كامل لهويّتك',
      fr: 'GRAND FORMAT A5 • DESIGN COMPLET',
      en: 'BIG A5 FORMAT • CUSTOM DESIGN',
    },
    name: {
      ar: 'ستاند A5 كبير — Double NFC و QR بتصميمك الخاص',
      fr: 'Grand Support A5 — Double NFC & QR Personnalisé',
      en: 'Big A5 Stand — Double NFC & QR Custom Design',
    },
    shortDesc: {
      ar: 'النسخة الكبيرة A5 بقاعدة فخمة وتصميم غرافيكي مخدوم خصيصاً باللوغو والألوان متاعك. فيه زوز شرائح NFC وزوز رموز QR مع بعضهم في لوحة وحدة.',
      fr: "Notre grand format A5 sur socle rigide avec création graphique 100 % sur mesure à votre logo. Combine 2 puces NFC + 2 QR codes sur la même plaque (ex : Avis Google + Instagram).",
      en: 'Statement A5 acrylic display with weighted base and 100% bespoke artwork matching your brand. Built with dual NFC chips + dual QR codes for two actions on one board.',
    },
    exampleNote: {
      ar: 'تصاميم مخصّصة لحرفائنا',
      fr: 'Créations sur mesure livrées',
      en: 'Custom client builds',
    },
    specs: {
      ar: [
        'Double NFC + Double QR (مثلاً Google + إنستغرام أو المينو)',
        'تصميم غرافيكي مخصّص 100% باسم المحل واللوغو',
        'مقاس A5 عريض بقاعدة سوداء/بيضاء أو شفّافة',
      ],
      fr: [
        'Double NFC + Double QR sur un même présentoir',
        'Design graphique sur mesure avec votre logo & couleurs',
        'Format A5 haute visibilité avec base rigide',
      ],
      en: [
        'Dual NFC + Dual QR (2 actions on a single stand)',
        'Custom graphic design crafted around your logo & colors',
        'High-visibility A5 acrylic with black/white or clear base',
      ],
    },
    cta: {
      ar: 'صمّم A5 واطلب — 60 د.ت',
      fr: 'Personnaliser A5 — 60 DT',
      en: 'Customize A5 — 60 DT',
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
        label: { ar: 'إنستغرام', fr: 'Instagram', en: 'Instagram' },
        image: '/assets/products/keychain-primary.webp',
      },
      {
        id: 'wa-warm',
        label: { ar: 'واتساب', fr: 'WhatsApp', en: 'WhatsApp' },
        image: '/assets/products/keychain-alt.webp',
      },
      {
        id: 'ig-pink',
        label: { ar: 'IG وردي', fr: 'IG Rose', en: 'IG Pink' },
        image: '/assets/products/keychain-ig.webp',
      },
      {
        id: 'tiktok',
        label: { ar: 'تيكتوك', fr: 'TikTok', en: 'TikTok' },
        image: '/assets/products/keychain-tiktok.webp',
      },
      {
        id: 'whatsapp',
        label: { ar: 'واتساب أخضر', fr: 'WA Vert', en: 'WA Green' },
        image: '/assets/products/keychain-wa.webp',
      },
      {
        id: 'facebook',
        label: { ar: 'فايسبوك', fr: 'Facebook', en: 'Facebook' },
        image: '/assets/products/keychain-fb.webp',
      },
    ],
    badge: {
      ar: 'دايماً معاك',
      fr: 'TOUJOURS SUR VOUS',
      en: 'PORTABLE NFC',
    },
    sizeTag: {
      ar: 'ميدالية مفاتيح NFC ذكيّة',
      fr: 'PORTE-CLÉS NFC INTELLIGENT',
      en: 'SMART NFC KEYCHAIN',
    },
    name: {
      ar: 'ميدالية مفاتيح NFC ذكيّة',
      fr: 'Porte-clés NFC Intelligent',
      en: 'Smart NFC Keychain',
    },
    shortDesc: {
      ar: 'ميدالية مفاتيح خفيفة ومتينة فيها شريحة NFC مدمجة. تهزّها معاك وين ما تمشي وتبارتاجي حسابك إنستغرام، واتساب، تيكتوك أو رقم تليفونك بلمسة وحدة.',
      fr: "Gardez votre carte digitale accrochée à vos clés. Un simple tap sur n'importe quel smartphone partage instantanément votre Instagram, WhatsApp, TikTok ou contact.",
      en: 'Keep your digital brand right on your keys. Tap any smartphone to instantly share your Instagram, WhatsApp, TikTok, or digital business card.',
    },
    exampleNote: {
      ar: 'اضغط باش تشوف الموديلات',
      fr: 'Aperçu des modèles disponibles',
      en: 'Tap to preview keychain styles',
    },
    specs: {
      ar: [
        'موديلات Instagram، WhatsApp، TikTok، Facebook أو خاص',
        'تغيير الرابط المبرمج وقت اللّي تحب بلا ما تبدّل الميدالية',
        'خامة صلبة مع حلقة ومشبك معدني أنيق',
      ],
      fr: [
        'Styles Instagram, WhatsApp, TikTok, Facebook ou perso',
        'Lien modifiable à tout moment sans racheter le porte-clés',
        'Finition résistante avec mousqueton métal robuste',
      ],
      en: [
        'Available in IG, WhatsApp, TikTok, Facebook & custom',
        'Re-writable link anytime without replacing the keychain',
        'Durable body with heavy-duty metal clasp & ring',
      ],
    },
    cta: {
      ar: 'اطلب ميدالية — 30 د.ت',
      fr: 'Commander Clé — 30 DT',
      en: 'Order Keychain — 30 DT',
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
    productType: { ar: 'ستاند A5 • Double NFC + QR', fr: 'Format A5 • Double NFC + QR', en: 'Big A5 • Double NFC + QR' },
    sector: { ar: 'قاعة رياضة — 93 502 000', fr: 'Salle de Sport & Fitness', en: 'Fitness & Gym Club' },
    features: {
      ar: 'تصميم أسود وذهبي فاخر لـ Google Reviews + Instagram بقاعدة شفّافة',
      fr: 'Design noir & or luxe sur base cristal pour Avis Google + Instagram',
      en: 'Black & gold luxury custom design on clear base for Google + Instagram',
    },
  },
  {
    id: 'escape-room-sousse',
    client: 'ESCAPE ROOM SOUSSE',
    category: 'a5',
    image: '/assets/work/work-escape-room-sousse.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'ستاند A5 • Double NFC + QR', fr: 'Format A5 • Double NFC + QR', en: 'Big A5 • Double NFC + QR' },
    sector: { ar: 'ترفيه وألعاب — سوسة', fr: 'Loisirs & Jeux — Sousse', en: 'Entertainment — Sousse' },
    features: {
      ar: 'تصميم غامق مخصّص لـ Google Reviews + Instagram',
      fr: 'Design sombre sur mesure pour Avis Google + Instagram',
      en: 'Custom dark theme for Google Reviews + Instagram',
    },
  },
  {
    id: 'k-pharma',
    client: 'K-PHARMA',
    category: 'a5',
    image: '/assets/work/work-kpharma.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'ستاند A5 • Double NFC + QR', fr: 'Format A5 • Double NFC + QR', en: 'Big A5 • Double NFC + QR' },
    sector: { ar: 'صيدلة وشبه صيدلة', fr: 'Parapharmacie & Santé', en: 'Health & Parapharmacy' },
    features: {
      ar: 'طلب أونلاين 24/24 + تقييمات Google بلمسة أو سكان',
      fr: 'Commande en ligne 24h/24 + Avis Google par NFC & QR',
      en: '24/7 online order link + Google Reviews via NFC & QR',
    },
  },
  {
    id: 'mizou-phone',
    client: 'MIZOU PHONE',
    category: 'a5',
    image: '/assets/work/work-mizou-phone.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'ستاند A5 • Double NFC + QR', fr: 'Format A5 • Double NFC + QR', en: 'Big A5 • Double NFC + QR' },
    sector: { ar: 'بيع الهواتف والإكسسوارات', fr: 'Smartphones & Accessoires', en: 'Smartphone Retail' },
    features: {
      ar: 'ستايل برتقالي بصورة المحل لإنستغرام وتيكتوك',
      fr: 'Visuel boutique personnalisé pour Instagram & TikTok',
      en: 'Storefront photo artwork linking Instagram & TikTok',
    },
  },
  {
    id: 'jungle-vapes',
    client: 'JUNGLE VAPES',
    category: 'a5',
    image: '/assets/work/work-jungle-vapes.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'ستاند A5 • NFC + QR مخصّص', fr: 'Format A5 • NFC + QR Sur Mesure', en: 'Big A5 • Custom NFC + QR' },
    sector: { ar: 'متجر مختص', fr: 'Boutique Spécialisée', en: 'Specialty Store' },
    features: {
      ar: 'تصميم نظيف باللوغو لتقييمات Google عبر NFC و QR',
      fr: 'Design dédié avec logo pour booster les avis Google',
      en: 'Branded layout with Tap & Hold NFC + Scan QR',
    },
  },
  {
    id: 'cm-house',
    client: 'C&M HOUSE',
    category: 'a5',
    image: '/assets/work/work-cm-house.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'ستاند A5 • Double NFC + QR', fr: 'Format A5 • Double NFC + QR', en: 'Big A5 • Double NFC + QR' },
    sector: { ar: 'هواتف وإكسسوارات', fr: 'Téléphonie & Accessoires', en: 'Mobile Accessories' },
    features: {
      ar: 'قاعدة شفّافة وتصميم خاص لرفع متابعين IG و TikTok',
      fr: 'Base cristal avec double lien Instagram & TikTok',
      en: 'Crystal base display linking Instagram & TikTok',
    },
  },
  {
    id: 'candy-sucette',
    client: 'CANDY SUCETTE',
    category: 'a5',
    image: '/assets/work/work-candy-sucette.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'ستاند A5 • NFC + QR مخصّص', fr: 'Format A5 • NFC + QR Sur Mesure', en: 'Big A5 • Custom NFC + QR' },
    sector: { ar: 'حلويات وهدايا', fr: 'Confiserie & Cadeaux', en: 'Sweets & Gifts' },
    features: {
      ar: 'تصميم وردي أنثوي متناسق مع ديكور المحل لإنستغرام',
      fr: 'Design pastel sur mesure assorti à la boutique',
      en: 'Pastel pink custom artwork built for Instagram growth',
    },
  },
  {
    id: 'inspiration-culture',
    client: 'INSPIRATION MAISON CULTURE',
    category: 'a5',
    image: '/assets/work/work-inspiration-culture.jpg',
    priceLabel: { ar: '60 د.ت', fr: '60 DT', en: '60 DT' },
    productType: { ar: 'ستاند A5 • Double NFC + QR', fr: 'Format A5 • Double NFC + QR', en: 'Big A5 • Double NFC + QR' },
    sector: { ar: 'ثقافة، فنون وموسيقى', fr: 'Ateliers, Musique & Café', en: 'Culture, Arts & Café' },
    features: {
      ar: 'رسوم فنية وموسيقية مخصّصة لتقييم Google وإنستغرام',
      fr: 'Illustration musicale unique pour Google & Instagram',
      en: 'Illustrated cultural artwork for Google + Instagram',
    },
  },
  {
    id: 'tek-tech-store',
    client: 'TEK TECH STORE',
    category: 'small',
    image: '/assets/work/work-tek-tech.jpg',
    priceLabel: { ar: '35 د.ت للوحدة', fr: '35 DT / unité', en: '35 DT each' },
    productType: { ar: 'ثنائي صغير (Google + Social)', fr: 'Duo Compact (Google + Social)', en: 'Small Duo (Google + Social)' },
    sector: { ar: 'هواتف وإكسسوارات', fr: 'Boutique Tech & Accessoires', en: 'Tech & Accessories' },
    features: {
      ar: 'ستاند Google Review + ستاند سوشيال ميديا كل واحد بـ 35 د.ت',
      fr: 'Support Avis Google + Support Réseaux Sociaux (35 DT pièce)',
      en: 'Separate Google Review + Social Media stands (35 DT each)',
    },
  },
  {
    id: 'good-vibes',
    client: 'GOOD VIBES CAFÉ',
    category: 'small',
    image: '/assets/work/work-good-vibes.jpg',
    priceLabel: { ar: '35 د.ت للوحدة', fr: '35 DT / unité', en: '35 DT each' },
    productType: { ar: 'ثنائي صغير (Google + Social)', fr: 'Duo Compact (Google + Social)', en: 'Small Duo (Google + Social)' },
    sector: { ar: 'كافيه وسويتس', fr: 'Café & Sweets', en: 'Café & Sweets' },
    features: {
      ar: 'ثنائي على الكونتوار: ستاند Google + ستاند سوشيال ميديا',
      fr: 'Duo comptoir : support Avis Google + réseaux sociaux',
      en: 'Countertop duo: Google Review + Social Media stands',
    },
  },
];

export const SITE_COPY = {
  nav: {
    products: { ar: 'المنتجات', fr: 'Produits', en: 'Products' },
    work: { ar: 'أعمالنا', fr: 'Réalisations', en: 'Our Work' },
    delivery: { ar: 'التوصيل 8 د.ت', fr: 'Livraison 8 DT', en: '8 DT Delivery' },
    demo: { ar: 'شوف NFC', fr: 'Démo NFC', en: 'NFC Video' },
    services: { ar: 'خدماتنا', fr: 'Services', en: 'Services' },
    order: { ar: 'اطلب توّة', fr: 'Commander', en: 'Order Now' },
  },
  hero: {
    infoTop: {
      ar: 'ستاندات وميداليات NFC • تصميم ومواقع — سوسة، تونس',
      fr: 'SUPPORTS & PORTE-CLÉS NFC • DESIGN & WEB — SOUSSE, TUNISIE',
      en: 'NFC STANDS & KEYCHAINS • DESIGN & WEB — SOUSSE, TUNISIA',
    },
    infoBottom: {
      ar: 'التوصيل لكامل الجمهورية بـ 8 د.ت • تصميم مخصّص ومبرمج جاهز للخدمة',
      fr: 'LIVRAISON PARTOUT EN TUNISIE 8 DT • PERSONNALISÉ & PRÊT À SCANNER',
      en: '8 DT ALL TUNISIA DELIVERY • CUSTOM BRANDED & READY TO TAP',
    },
    scream: {
      ar: 'ستاند Google (35 د.ت)  •  ستاند سوشيال (35 د.ت)  •  A5 مخصّص (60 د.ت)  •  ميدالية (30 د.ت)',
      fr: 'GOOGLE (35 DT)  •  SOCIAL (35 DT)  •  A5 DOUBLE NFC & QR (60 DT)  •  PORTE-CLÉS (30 DT)',
      en: 'GOOGLE (35 DT)  •  SOCIAL (35 DT)  •  A5 DOUBLE NFC+QR (60 DT)  •  KEYCHAIN (30 DT)',
    },
    ctaProducts: {
      ar: 'تصفّح المنتجات (من 30 د.ت)',
      fr: 'VOIR LES PRODUITS (DÈS 30 DT)',
      en: 'BROWSE PRODUCTS (FROM 30 DT)',
    },
    ctaOrder: {
      ar: 'اطلب مباشرة عبر واتساب',
      fr: 'COMMANDER SUR WHATSAPP',
      en: 'ORDER ON WHATSAPP',
    },
    deliveryBadge: {
      ar: 'التوصيل لكامل تونس بـ 8 د.ت',
      fr: 'LIVRAISON TOUTE LA TUNISIE : 8 DT',
      en: 'ALL TUNISIA DELIVERY: 8 DT',
    },
    scrollCue: {
      ar: '(انزل لتحت)',
      fr: '(DÉFILER)',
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
      ar: 'التوصيل لكامل تونس — 8 د.ت فقط',
      fr: 'LIVRAISON TOUTE LA TUNISIE — 8 DT',
      en: 'ALL TUNISIA DELIVERY — 8 DT FLAT',
    },
    headline: {
      ar: 'وين ما كنت في تونس، نوصّلولك طلبيتك لباب المحل بـ 8 د.ت برك.',
      fr: 'Où que vous soyez en Tunisie, votre commande arrive en boutique pour 8 DT seulement.',
      en: 'Delivered straight to your business door anywhere in Tunisia for a flat 8 DT.',
    },
    pillars: [
      {
        code: '01',
        title: { ar: 'كل الـ 24 ولاية', fr: '24 Gouvernorats', en: 'All 24 Governorates' },
        desc: {
          ar: 'إرسال سريع من سوسة لتونس العاصمة، صفاقس، نابل، بنزرت، المنستير وكل الولايات.',
          fr: 'Expédition rapide depuis Sousse vers Tunis, Sfax, Nabeul, Bizerte, le Sud et partout.',
          en: 'Fast dispatch from Sousse to Tunis, Sfax, Nabeul, Bizerte, and every region.',
        },
      },
      {
        code: '02',
        title: { ar: 'تخليص عند الاستلام', fr: 'Paiement à la réception', en: 'Cash on Delivery' },
        desc: {
          ar: 'توصلك طلبيتك حتى للكونتوار وتخلّص وقت تستلمها.',
          fr: 'Payez en espèces directement au livreur lors de la remise du colis.',
          en: 'Pay securely in cash when your custom NFC hardware is handed to you.',
        },
      },
      {
        code: '03',
        title: { ar: 'تصميم وبرمجة حاضرين', fr: 'Design & NFC inclus', en: 'Programmed & Ready' },
        desc: {
          ar: 'نخدمولك التصميم باللوغو ونبرمجو شرائح الـ NFC قبل ما نبعثولك الكولّي.',
          fr: 'Création graphique et programmation NFC complètes avant l’expédition.',
          en: 'Graphic customization and NFC link programming completed before shipping.',
        },
      },
      {
        code: '04',
        title: { ar: 'تحضير في 24–48 ساعة', fr: 'Prêt en 24–48h', en: '24–48h Turnaround' },
        desc: {
          ar: 'خدمة متقونة وسريعة بلا ما تعطّل شغلك.',
          fr: 'Production soignée et envoi rapide pour équiper votre comptoir sans attendre.',
          en: 'Quick studio turnaround with sharp acrylic finishing and careful packaging.',
        },
      },
    ],
  },
  catalog: {
    indicator: '/02',
    label: { ar: 'المنتجات والأسعار', fr: 'PRODUITS & TARIFS', en: 'NFC HARDWARE STORE' },
    kicker: {
      ar: '4 منتجات منفصلة • شريحة NFC أصلية • توصيل 8 د.ت',
      fr: '4 PRODUITS DISTINCTS • MÊME TECH NFC • LIVRAISON 8 DT',
      en: '4 DISTINCT ITEMS • GENUINE NFC TECH • 8 DT TUNISIA DELIVERY',
    },
    heading: {
      ar: 'تشكيلة NFC لمحلك ولاستعمالك الشخصي',
      fr: 'Nos supports NFC & porte-clés intelligents',
      en: 'NFC Stands & Keychains Built to Convert',
    },
    subheading: {
      ar: 'ستاند تقييمات Google (35 د.ت) وستاند السوشيال ميديا (35 د.ت) كل واحد قطعة مستقلة بنفس تقنية الـ NFC، وعندك زادة الحجم الكبير A5 Double NFC+QR (60 د.ت) والميدالية (30 د.ت).',
      fr: 'Le support Avis Google (35 DT) et le support Réseaux Sociaux (35 DT) sont deux produits distincts utilisant la même technologie NFC — complétés par le grand A5 sur mesure (60 DT) et le porte-clés (30 DT).',
      en: 'Our Google Review Stand (35 DT) and Social Media Link Stand (35 DT) are two distinct products powered by the exact same NFC tech — alongside the bespoke Big A5 (60 DT) and Smart Keychain (30 DT).',
    },
    deliveryPill: { ar: '+ 8 د.ت توصيل كل تونس', fr: '+ 8 DT livraison Tunisie', en: '+ 8 DT Tunisia delivery' },
    currency: { ar: 'د.ت', fr: 'DT', en: 'DT' },
  },
  work: {
    indicator: '/03',
    label: { ar: 'أعمالنا على أرض الواقع', fr: 'NOS RÉALISATIONS', en: 'OUR PAID WORK' },
    kicker: { ar: 'طلبات حقيقية مُسلّمة', fr: 'COMMANDES LIVRÉES & PAYÉES', en: 'REAL PAID CLIENT ORDERS' },
    heading: {
      ar: 'شوف كيفاش طالعين فوق كونتوارات الحرفاء',
      fr: 'Sur les vrais comptoirs de nos clients',
      en: 'Live on real client counters across Tunisia',
    },
    subheading: {
      ar: 'هذي موش صور تجريبية — كلها طلبات حقيقية تسلّمت لحرفاء في تونس. ثبّت يدك ولا اضغط على أي صورة باش تشوفها بالحجم الكبير.',
      fr: 'Zéro maquette 3D : uniquement des créations livrées chez nos clients. Survolez ou maintenez une carte pour la figer, puis cliquez pour zoomer.',
      en: 'Zero 3D mockups — every photo below is a real paid client delivery. Hover or press-and-hold to catch the bounce, tap to inspect full size.',
    },
    filters: {
      all: { ar: 'الكل (10)', fr: 'Tout voir (10)', en: 'All Work (10)' },
      a5: { ar: 'ستاند A5 — 60 د.ت (8)', fr: 'Grand A5 — 60 DT (8)', en: 'Big A5 — 60 DT (8)' },
      small: { ar: 'ستاند صغير — 35 د.ت (2)', fr: 'Compact — 35 DT (2)', en: 'Small — 35 DT (2)' },
    },
    orderSimilar: {
      ar: 'نحبّ واحد كيفو لمحلّي',
      fr: 'Commander un modèle similaire',
      en: 'Order Similar for My Shop',
    },
    closeModal: { ar: 'إغلاق', fr: 'Fermer', en: 'Close' },
  },
  manifesto: {
    indicator: '/04',
    label: { ar: 'فكرة الـ NFC في الواقع', fr: 'LE CONCEPT NFC EN VIDÉO', en: 'NFC IN ACTION' },
    kicker: {
      ar: 'فيديو حقيقي • شوف كيفاش تقرّب التليفون تتحلّ الصفحة',
      fr: 'VIDÉO RÉELLE • APPROCHEZ LE TÉLÉPHONE → AVIS GOOGLE',
      en: 'REAL VIDEO • TAP PHONE → GOOGLE REVIEW OPENS',
    },
    statement: {
      ar: 'فكرة الـ NFC بسيطة على اللخر: تقرّب التليفون من الستاند أو الميدالية، تطلعلك طول صفحة تقييم Google (أو السوشيال ميديا متاعك) من غير ما الحريف يكتب حرف ولا يسكانّي.',
      fr: "Le principe du NFC est immédiat : approchez simplement le smartphone de la carte Google ou du support, et la page d'avis s'ouvre à l'écran en une fraction de seconde.",
      en: 'The NFC concept is effortless: bring a smartphone close to your Google Review or Social card, and the review popup opens instantly on screen — zero typing, zero friction.',
    },
    videoBadge: {
      ar: 'تجربة حقيقية • بدون صوت • تشغيل متواصل',
      fr: 'DÉMO RÉELLE • BOUCLE AUTO • SANS SON',
      en: 'REAL DEMO • AUTO-LOOPING • MUTED',
    },
    videoCaption: {
      ar: 'شوف في الفيديو: بمجرّد ما تقرّب التليفون لستاند Google NFC، تتحل صفحة التقييم 5 نجوم مباشرة.',
      fr: 'Regardez : dès que le téléphone approche la carte Google NFC, la fenêtre 5 étoiles apparaît.',
      en: 'Watch: the moment the phone touches the Google NFC card, the 5-star review window launches.',
    },
    reelTitle: { ar: 'جرّب السيناريو التفاعلي', fr: 'SIMULATEUR INTERACTIF', en: 'INTERACTIVE DEMO' },
    reelYears: { ar: '(NFC + QR + ديجيتال)', fr: '(NFC + QR + DIGITAL)', en: '(NFC + QR + DIGITAL)' },
    reelHint: {
      ar: 'اضغط على البطاقة باش تجرب سيناريوهات مختلفة (Google Reviews، سوشيال ميديا، ميدالية مفاتيح أو مينو).',
      fr: 'Cliquez sur la carte pour tester différents usages : Avis Google, Réseaux Sociaux, Porte-clés ou Menu.',
      en: 'Click to simulate how TapGo cards trigger Google Reviews, Social Links, Keychains, or Digital Menus.',
    },
    reelCta: { ar: 'جرّب اللمسة', fr: 'TESTER LE TAP', en: 'TEST THE TAP' },
  },
  services: {
    indicator: '/05',
    label: { ar: 'خدمات أخرى للبيزنس', fr: 'STUDIO CRÉATIF & WEB', en: 'BEYOND HARDWARE' },
    kicker: {
      ar: 'تحتاج موقع، لوغو ولا سيستام كامل؟ نخدموه معاك.',
      fr: 'Besoin d’un logo, d’un site web ou d’un système sur mesure ? On gère tout.',
      en: 'Need branding, a custom website, or an interactive system? We build the full stack.',
    },
    words: [
      {
        word: { ar: 'ستاندات وميداليات NFC', fr: 'SUPPORTS & CLÉS NFC', en: 'NFC HARDWARE' },
        sub: {
          ar: 'ستاند Google 35 د.ت، ستاند سوشيال 35 د.ت، A5 مخصّص 60 د.ت، وميدالية 30 د.ت.',
          fr: 'Google 35 DT, Social 35 DT, A5 Double NFC+QR 60 DT & Porte-clés 30 DT.',
          en: 'Google 35 DT, Social 35 DT, A5 Double NFC+QR 60 DT & Keychain 30 DT.',
        },
      },
      {
        word: { ar: 'تصميم وهويّة بصريّة', fr: 'DESIGN & IDENTITÉ', en: 'BRAND DESIGN' },
        sub: {
          ar: 'لوغوات، باكدجينغ، تصاميم سوشيال ميديا ومطبوعات نظيفة ترفع قيمة مشروعك.',
          fr: 'Logos, packaging, visuels réseaux sociaux et supports print à fort impact.',
          en: 'Logos, packaging, ad creatives, and high-contrast visual identities.',
        },
      },
      {
        word: { ar: 'مواقع ومينو تفاعلي', fr: 'SITES WEB & MENUS', en: 'WEBSITES' },
        sub: {
          ar: 'مواقع سريعة ومينو ديجيتال للكافيهات، المطاعم، العيادات والشركات.',
          fr: 'Sites vitrines rapides, catalogues en ligne et menus interactifs sur mesure.',
          en: 'Custom animated flagship websites, digital menus, and landing machines.',
        },
      },
      {
        word: { ar: 'بورتال وسيستام خاص', fr: 'SYSTÈMES SUR MESURE', en: 'WEB SYSTEMS' },
        sub: {
          ar: 'حجوزات، طلبات أونلاين، وأتمتة شغل مربوطة بالواتساب والـ NFC.',
          fr: 'Portails de réservation, tunnels de commande WhatsApp et outils internes.',
          en: 'Booking engines, smart catalogs, and custom business workflows.',
        },
      },
      {
        word: { ar: 'أي فكرة في بالك', fr: 'VOTRE PROJET SUR MESURE', en: 'ANYTHING CUSTOM' },
        sub: {
          ar: 'قوللنا شنوّة يلزم لمشروعك في سوسة أو أي ولاية — واحنا نتكفّلو بالتنفيذ.',
          fr: 'Expliquez-nous votre objectif à Sousse ou partout en Tunisie : on le construit.',
          en: 'Bring any ambitious idea for your business — we engineer and ship it.',
        },
      },
    ],
  },
  base: {
    label: { ar: 'مقرّنا — سوسة', fr: 'TAPGO HQ', en: 'TAPGO HQ' },
    headline: {
      ar: 'نخدمو من سوسة ونوصّلو لكل ولاية في تونس بـ 8 د.ت — سرعة في التنفيذ وجودة تشوفها بعينيك.',
      fr: 'Basés à Sousse, on livre dans toute la Tunisie pour 8 DT avec un seul mot d’ordre : qualité et rapidité.',
      en: 'Born in Sousse, delivering across all 24 Tunisian governorates for 8 DT — sharp execution with zero fluff.',
    },
    pillars: [
      {
        code: '01',
        title: { ar: 'من الطاولة للتليفون', fr: 'PHYSIQUE → DIGITAL', en: 'COUNTER TO PHONE' },
        detail: {
          ar: 'لمسة وحدة من حريفك تزيدلك تقييمات Google ومتابعين إنستغرام وتيكتوك كل نهار.',
          fr: 'Chaque passage en caisse devient un avis Google 5 étoiles ou un nouvel abonné.',
          en: 'Turn daily foot traffic into 5-star Google reviews and real social followers.',
        },
      },
      {
        code: '02',
        title: { ar: 'تصميم على قياس محلك', fr: 'DESIGN SUR MESURE', en: 'BESPOKE ARTWORK' },
        detail: {
          ar: 'كل ستاند A5 يتصمّم باللوغو وألوان براندك قبل ما يتطبع، ما فماش قوالب مكرّرة.',
          fr: 'Votre logo, vos couleurs, votre identité : zéro modèle générique copié-collé.',
          en: 'Tailored around your real shop logo and aesthetic — never recycled templates.',
        },
      },
      {
        code: '03',
        title: { ar: 'توصيل لكامل تونس 8 د.ت', fr: 'LIVRAISON TUNISIE 8 DT', en: '8 DT ALL TUNISIA' },
        detail: {
          ar: 'وين ما كان محلك — الشمال، الوسط ولا الجنوب — توصلك طلبيتك لباب البوتيك بـ 8 د.ت.',
          fr: 'Livraison rapide partout en Tunisie à tarif fixe de 8 DT, paiement à la réception.',
          en: 'Flat 8 DT nationwide delivery across all 24 governorates, cash on delivery.',
        },
      },
    ],
  },
  footer: {
    index: '/06',
    label: { ar: 'تواصل والطلب المباشر', fr: 'COMMANDE & CONTACT', en: 'CONTACT & ORDER' },
    directLine: { ar: 'الخط المباشر', fr: 'LIGNE DIRECTE', en: 'DIRECT LINE' },
    statement1: { ar: 'حاضر تطلب السيبور متاعك؟', fr: 'Prêt à équiper votre comptoir ?', en: 'Ready to upgrade your counter?' },
    statement2: { ar: 'ابعثلنا على الواتساب ولا كلّمنا مباشرة.', fr: 'Écrivez sur WhatsApp ou appelez directement.', en: 'Message us on WhatsApp or call direct.' },
    sendTarget: { ar: 'افتح استمارة الطلب السريع ←', fr: 'OUVRIR LE BON DE COMMANDE →', en: 'OPEN QUICK ORDER →' },
    backTop: { ar: 'ارجع للفوق ↑', fr: 'HAUT DE PAGE ↑', en: 'BACK TO TOP ↑' },
    creditsBrand: { ar: 'TAPGO — حلول ذكية', fr: 'TAPGO SMART SOLUTIONS', en: 'TAPGO SMART SOLUTIONS' },
    creditsCity: {
      ar: 'سوسة، تونس • توصيل لكل الولايات 8 د.ت • 441 843 55',
      fr: 'SOUSSE, TUNISIE • LIVRAISON 8 DT — 55 843 441',
      en: 'SOUSSE, TUNISIA • 8 DT DELIVERY — 55 843 441',
    },
  },
  sim: {
    badge: { ar: 'تجربة مباشرة // 0.3 ثانية', fr: 'DÉMO LIVE // 0,3s', en: 'LIVE DEMO // 0.3s' },
    title: { ar: 'جرّب اللمسة توّة', fr: 'TESTEZ LE TAP', en: 'TEST THE TAP' },
    tapPrompt: {
      ar: 'انزل على البطاقة باش تجرب NFC',
      fr: 'CLIQUEZ SUR LA CARTE POUR SIMULER',
      en: 'CLICK CARD TO SIMULATE NFC TAP',
    },
    deployBtn: {
      ar: 'اطلب هذا لمشروعي',
      fr: 'COMMANDER POUR MON BUSINESS',
      en: 'ORDER THIS FOR MY BUSINESS',
    },
    modes: [
      {
        id: 'google',
        label: { ar: 'تقييمات GOOGLE (35 د.ت)', fr: 'AVIS GOOGLE (35 DT)', en: 'GOOGLE REVIEWS (35 DT)' },
        industryHint: { ar: 'ستاند مخصّص لقوقل فقط', fr: 'SUPPORT GOOGLE DÉDIÉ', en: 'DEDICATED GOOGLE STAND' },
        headline: {
          ar: 'لمسة وحدة → الحريف يقيمك 5 نجوم في 3 ثواني',
          fr: 'UN TAP → AVIS GOOGLE 5 ÉTOILES EN 3 SECONDES',
          en: 'ONE TAP → 5-STAR GOOGLE REVIEW POPUP IN 3 SECONDS',
        },
        metric: { ar: '0.3 ثانية', fr: '0,3s SCAN', en: '0.3s SCAN' },
        actionLabel: { ar: 'بلا أي تطبيق', fr: 'SANS APPLICATION', en: 'ZERO APP INSTALL' },
        payload: {
          ar: [
            'يحلّ صفحة تقييم Google Maps متاعك مباشرة فوق تليفون الحريف',
            'قطعة منفصلة بـ 35 د.ت بنفس تقنية الـ NFC السريعة',
            'يزيدلك التقييمات الإيجابية وترتيب محلك في خرائط قوقل',
          ],
          fr: [
            'Ouvre instantanément votre fiche Google Avis sans taper de lien',
            'Support dédié à 35 DT avec la même puce NFC haute vitesse',
            'Augmente naturellement vos avis 5 étoiles et votre visibilité Maps',
          ],
          en: [
            'Opens your Google Review popup directly on the customer’s phone',
            'Dedicated 35 DT stand powered by the same instant NFC tech',
            'Boosts 5-star reviews and local Google Maps ranking effortlessly',
          ],
        },
      },
      {
        id: 'social',
        label: { ar: 'سوشيال ميديا (35 د.ت)', fr: 'RÉSEAUX SOCIAUX (35 DT)', en: 'SOCIAL LINKS (35 DT)' },
        industryHint: { ar: 'ستاند مخصّص للسوشيال', fr: 'SUPPORT SOCIAL DÉDIÉ', en: 'DEDICATED SOCIAL STAND' },
        headline: {
          ar: 'لمسة وحدة → تتحلّ صفحتك إنستغرام، تيكتوك أو فايسبوك مباشرة',
          fr: 'UN TAP → OUVERTURE DIRECTE INSTAGRAM, TIKTOK OU FACEBOOK',
          en: 'ONE TAP → DIRECT INSTAGRAM, TIKTOK OR FACEBOOK FOLLOW',
        },
        metric: { ar: 'نفس تقنية NFC', fr: 'MÊME TECH NFC', en: 'SAME NFC TECH' },
        actionLabel: { ar: 'iPHONE + ANDROID', fr: 'IPHONE + ANDROID', en: 'IPHONE + ANDROID' },
        payload: {
          ar: [
            'قطعة مستقلة عن ستاند قوقل وموجّهة لزيادة المتابعين',
            'نفس شريحة NFC السريعة — يفتح بروفايلك طول في التطبيق',
            'متوفر بـ 35 د.ت أو مدمج مع Google في موديل A5 الكبير (60 د.ت)',
          ],
          fr: [
            'Objet distinct du support Google, pensé pour vos abonnés',
            'Même technologie NFC : ouvre votre profil directement dans l’app',
            '35 DT seul, ou combiné avec Google sur le grand A5 (60 DT)',
          ],
          en: [
            'Separate product from the Google stand, focused on social growth',
            'Same instant NFC chip — launches your profile straight in-app',
            '35 DT standalone, or combined with Google on Big A5 (60 DT)',
          ],
        },
      },
      {
        id: 'keychain',
        label: { ar: 'ميدالية مفاتيح (30 د.ت)', fr: 'PORTE-CLÉS NFC (30 DT)', en: 'NFC KEYCHAIN (30 DT)' },
        industryHint: { ar: '30 د.ت • دايماً معاك', fr: '30 DT • NOMADE', en: '30 DT • PORTABLE' },
        headline: {
          ar: 'لمسة على مفاتيحك → تبارتاجي حسابك أو واتسابك في لحظة',
          fr: 'UN TAP SUR VOS CLÉS → PARTAGE INSTANTANÉ WHATSAPP / IG',
          en: 'TAP YOUR KEYCHAIN → SHARE INSTAGRAM OR WHATSAPP INSTANTLY',
        },
        metric: { ar: 'رابط متجدّد', fr: 'LIEN MODIFIABLE', en: 'DYNAMIC LINK' },
        actionLabel: { ar: 'توصيل 8 د.ت', fr: 'LIVRAISON 8 DT', en: '8 DT DELIVERY' },
        payload: {
          ar: [
            'ممتازة لأصحاب المشاريع، السيلز، المبدعين والستورز',
            'تقربها للتليفون يطلع حساب إنستغرام، تيكتوك أو رقم الواتساب',
            'تتبدّل برمجتها أي وقت وبلا ما تعاود تشري قطعة جديدة',
          ],
          fr: [
            'Parfait pour entrepreneurs, vendeurs, créateurs et boutiques',
            'Partage Instagram, TikTok, WhatsApp ou fiche contact d’un geste',
            'Lien reprogrammable à tout moment selon vos campagnes',
          ],
          en: [
            'Ideal for founders, sales reps, creators, and mobile teams',
            'Shares Instagram, TikTok, WhatsApp, or contact card in one tap',
            'Link can be updated anytime without replacing the keychain',
          ],
        },
      },
    ] as NfcSimMode[],
  },
  drawer: {
    kicker: { ar: 'سوسة، تونس // توصيل لكامل الجمهورية 8 د.ت', fr: 'SOUSSE, TN // LIVRAISON TUNISIE 8 DT', en: 'SOUSSE, TN // 8 DT ALL TUNISIA DELIVERY' },
    title: { ar: 'أطلب توّة في دقيقة', fr: 'FINALISER VOTRE COMMANDE', en: 'ORDER OR CUSTOMIZE NOW' },
    sub: {
      ar: 'اختار المنتج والكمية، وحط اسم محلك وولايتك — تتبعث طلبيتك منظّمة ديريكت للواتساب على',
      fr: 'Choisissez votre produit, la quantité et votre ville — votre commande s’ouvre directement sur WhatsApp au',
      en: 'Pick your product, quantity, and governorate — sends a clean order directly to our WhatsApp at',
    },
    step1: { ar: '01 / اختار المنتج أو الخدمة', fr: '01 / CHOISIR LE PRODUIT OU SERVICE', en: '01 / SELECT PRODUCT OR SERVICE' },
    qtyLabel: { ar: 'الكمية', fr: 'QUANTITÉ', en: 'QUANTITY' },
    variantLabel: { ar: 'الموديل / المنصة المطلوبة', fr: 'MODÈLE / PLATEFORME', en: 'STYLE / PLATFORM' },
    step2: { ar: '02 / اسم المحل أو البراند', fr: '02 / NOM DE VOTRE COMMERCE', en: '02 / YOUR BUSINESS OR NAME' },
    businessPlaceholder: { ar: 'مثال: Café Horizon / Boutique Amal', fr: 'Ex : Café Horizon / Boutique Amal', en: 'e.g. Café Horizon / Boutique Amal' },
    cityLabel: { ar: '03 / الولاية والعنوان للتوصيل (8 د.ت لكامل تونس)', fr: '03 / GOUVERNORAT & ADRESSE (LIVRAISON 8 DT)', en: '03 / CITY & ADDRESS (8 DT ALL TUNISIA)' },
    cityPlaceholder: { ar: 'مثال: سوسة، سهلول / تونس، المنزه / صفاقس...', fr: 'Ex : Sousse, Sahloul / Tunis, Menzah / Sfax...', en: 'e.g. Sousse, Tunis, Sfax, Nabeul...' },
    step4: { ar: '04 / الرابط اللّي تحب نبرمجوه أو ملاحظات التصميم', fr: '04 / LIENS À PROGRAMMER & DÉTAILS DESIGN', en: '04 / LINKS TO PROGRAM & DESIGN NOTES' },
    notesPlaceholder: {
      ar: 'ابعتلنا رابط Google Maps، اسم حسابك Instagram/TikTok، أو شنوّة تحب نحطّو في التصميم...',
      fr: 'Lien Google Avis, compte Instagram/TikTok, couleurs souhaitées ou demande site web...',
      en: 'Google Review link, Instagram/TikTok handle, brand colors, or custom project details...',
    },
    summaryProduct: { ar: 'المنتج', fr: 'Produit', en: 'Subtotal' },
    summaryDelivery: { ar: 'التوصيل (لكامل تونس)', fr: 'Livraison (Toute la Tunisie)', en: 'Delivery (All Tunisia)' },
    summaryTotal: { ar: 'المجموع عند الاستلام', fr: 'Total à la livraison', en: 'Total on Delivery' },
    whatsappCta: { ar: 'ابعث الطلبية على واتساب', fr: 'ENVOYER SUR WHATSAPP', en: 'SEND ORDER ON WHATSAPP' },
    callBtn: { ar: 'اتصل', fr: 'APPELER', en: 'CALL' },
    copyBtn: { ar: 'انسخ الرقم', fr: 'COPIER', en: 'COPY NUMBER' },
    copiedBtn: { ar: 'تم النسخ', fr: 'COPIÉ', en: 'COPIED' },
  },
  preloader: {
    tag: { ar: 'تاب قو // سوسة', fr: 'TAPGO // SOUSSE', en: 'TAPGO // SOUSSE' },
    sub: { ar: 'نحضّرو في التجربة', fr: 'CHARGEMENT', en: 'LOADING TAPGO' },
  },
};

export const ORDER_OPTIONS = [
  {
    id: 'google-stand',
    priceDt: 35,
    label: { ar: 'ستاند Google NFC — 35 د.ت', fr: 'Support Google NFC — 35 DT', en: 'Google NFC Stand — 35 DT' },
  },
  {
    id: 'social-stand',
    priceDt: 35,
    label: { ar: 'ستاند سوشيال NFC — 35 د.ت', fr: 'Support Social NFC — 35 DT', en: 'Social NFC Stand — 35 DT' },
  },
  {
    id: 'a5-double',
    priceDt: 60,
    label: { ar: 'ستاند A5 Double NFC+QR — 60 د.ت', fr: 'Grand A5 Double NFC+QR — 60 DT', en: 'Big A5 Double NFC+QR — 60 DT' },
  },
  {
    id: 'keychain',
    priceDt: 30,
    label: { ar: 'ميدالية NFC — 30 د.ت', fr: 'Porte-clés NFC — 30 DT', en: 'NFC Keychain — 30 DT' },
  },
  {
    id: 'custom-bundle',
    priceDt: 0,
    label: { ar: 'باك كامل / موقع / تصميم خاص', fr: 'Pack / Site Web / Sur mesure', en: 'Bundle / Website / Custom' },
  },
] as const;

export const SOCIAL_STAND_PLATFORMS: Record<Lang, string[]> = {
  ar: ['Instagram', 'TikTok', 'Facebook', 'WhatsApp', 'صفحة روابط شاملة'],
  fr: ['Instagram', 'TikTok', 'Facebook', 'WhatsApp', 'Multi-liens / Linktree'],
  en: ['Instagram', 'TikTok', 'Facebook', 'WhatsApp', 'All-in-One Link Hub'],
};

export const KEYCHAIN_STYLES: Record<Lang, string[]> = {
  ar: ['Instagram', 'WhatsApp', 'TikTok', 'Facebook', 'شعار / رابط مخصّص'],
  fr: ['Instagram', 'WhatsApp', 'TikTok', 'Facebook', 'Logo / Lien personnalisé'],
  en: ['Instagram', 'WhatsApp', 'TikTok', 'Facebook', 'Custom Logo / Link'],
};

export const A5_COMBO_PRESETS: Record<Lang, string[]> = {
  ar: ['Google Reviews + Instagram', 'Google Reviews + TikTok', 'Menu + Google Reviews', 'موقع / واتساب + سوشيال'],
  fr: ['Avis Google + Instagram', 'Avis Google + TikTok', 'Menu Digital + Avis Google', 'WhatsApp / Site + Réseaux'],
  en: ['Google Reviews + Instagram', 'Google Reviews + TikTok', 'Digital Menu + Google Reviews', 'Website / WhatsApp + Social'],
};
