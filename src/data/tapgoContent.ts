export interface SolutionSlab {
  id: string;
  index: string;
  title: string;
  category: string;
  format: string;
  scope: string;
  image?: string;
  canvasMode?: 'motion' | 'custom';
  accentTag: string;
  chips: { label: string; tag: string }[];
}

export interface ServiceWord {
  word: string;
  sub: string;
}

export interface NfcSimMode {
  id: string;
  label: string;
  industryHint: string;
  headline: string;
  metric: string;
  actionLabel: string;
  payload: string[];
}

export const TAPGO_CONTACT = {
  brand: 'TAPGO',
  tagline: 'SMART SOLUTIONS',
  city: 'SOUSSE, TUNISIA',
  phoneRaw: '55843441',
  phoneDisplay: '55 843 441',
  phoneIntl: '+216 55 843 441',
  telHref: 'tel:+21655843441',
  whatsappHref: 'https://wa.me/21655843441',
  instagramHandle: '@tapgotn',
  instagramHref: 'https://www.instagram.com/tapgotn/',
};

export const HERO_COPY = {
  subLeft: 'TAPGO // SMART SOLUTIONS',
  subCenterTop: 'B2B DIGITAL & NFC INFRASTRUCTURE — SOUSSE, TN',
  subCenterBottom: 'NO CORPORATE FLUFF. NO TEMPLATE CRAP. JUST EXECUTION THAT SELLS.',
  ctaLabel: 'START A PROJECT',
  scrollCue: '(SCROLL)',
};

export const MANIFESTO_COPY = {
  indicator: '/02',
  label: 'THE WEAPON',
  kicker: 'TELL US THE GOAL. WE BUILD THE REST.',
  statement:
    "Polite brands get ignored. We engineer loud, sharp digital systems for businesses that refuse to blend in. Smart NFC hardware in someone's hand, ruthless design, custom web builds, or whatever your business needs next — you name it, we make it lethal.",
  reelTitle: 'LIVE PROOF',
  reelYears: '(NFC + DIGITAL)',
  reelCta: 'TEST THE TAP',
};

export const FOCUS_COPY = {
  indicator: '/03',
  label: 'NO CALM HYPE',
  paragraphs: [
    'Most agencies hide behind three-month strategy decks and safe pastel templates while your competitors take the client. We skip the corporate theatre completely.',
    'One physical tap, one ruthless visual identity, one high-speed digital system — built to make people stop scrolling, remember your name, and buy. Whatever sector you run in, you define the target. We build every layer required to hit it.',
  ],
  matrixLabel: 'WHAT WE DEPLOY',
  matrixRows: [
    { item: 'NFC Smart Cards & Tap Hardware', spec: 'Instant Hand-to-Screen' },
    { item: 'Brand Warfare & Visual Design', spec: 'Zero Generic Templates' },
    { item: 'Websites, Portals & E-Commerce', spec: 'Engineered For Speed' },
    { item: 'Motion, Content & Custom Systems', spec: 'Name Your Requirement' },
  ],
};

export const SOLUTION_SLABS: SolutionSlab[] = [
  {
    id: 'nfc-cards',
    index: '01',
    title: 'TAP TO OWN',
    category: 'NFC HARDWARE',
    format: 'MATTE / METAL / CUSTOM',
    scope: 'ANY BUSINESS SECTOR',
    image: '/assets/case-nfc.jpg',
    accentTag: 'ONE TAP. ZERO FRICTION.',
    chips: [
      { label: 'SMART CARDS', tag: '0.3s SCAN' },
      { label: 'REVIEW STANDS', tag: 'COUNTERTOP' },
      { label: 'TEAM BADGES', tag: 'SALES FLEET' },
      { label: 'DYNAMIC LINKS', tag: 'LIVE EDIT' },
    ],
  },
  {
    id: 'brand-design',
    index: '02',
    title: 'KILL THE NOISE',
    category: 'DESIGN & BRAND',
    format: 'IDENTITY / PRINT / UI',
    scope: 'BUILT TO STAND OUT',
    image: '/assets/case-brand.jpg',
    accentTag: 'LOOK UNDENIABLE OR GET FORGOTTEN.',
    chips: [
      { label: 'VISUAL IDENTITY', tag: 'LOGOS & SYSTEMS' },
      { label: 'PACKAGING', tag: 'PHYSICAL EDGE' },
      { label: 'DECKS & PRINT', tag: 'HIGH CONTRAST' },
      { label: 'AD CREATIVES', tag: 'CONVERSION' },
    ],
  },
  {
    id: 'web-platforms',
    index: '03',
    title: 'OWN THE SCREEN',
    category: 'WEB & SYSTEMS',
    format: 'CUSTOM ARCHITECTURE',
    scope: 'SPEED & AUTHORITY',
    image: '/assets/case-systems.jpg',
    accentTag: 'NO BLOATED TEMPLATES. RAW CODE.',
    chips: [
      { label: 'FLAGSHIP SITES', tag: 'ANIMATED' },
      { label: 'WEB PLATFORMS', tag: 'B2B PORTALS' },
      { label: 'BOOKING & FLOWS', tag: 'AUTOMATED' },
      { label: 'E-COMMERCE', tag: 'FAST CHECKOUT' },
    ],
  },
  {
    id: 'attention-motion',
    index: '04',
    title: 'MAKE THEM STARE',
    category: 'CONTENT & MOTION',
    format: 'KINETIC / 3D / CAMPAIGNS',
    scope: 'HIGH VOLTAGE',
    canvasMode: 'motion',
    accentTag: 'ATTENTION IS CURRENCY. TAKE IT.',
    chips: [
      { label: 'MOTION DESIGN', tag: '60 FPS' },
      { label: 'SOCIAL ENGINES', tag: 'HIGH IMPACT' },
      { label: 'PRODUCT VISUALS', tag: 'DARK LUXURY' },
      { label: 'LAUNCH ASSETS', tag: 'CAMPAIGN READY' },
    ],
  },
  {
    id: 'anything-custom',
    index: '05',
    title: 'YOUR MOVE',
    category: 'CUSTOM BUILDS',
    format: 'HARDWARE + SOFTWARE',
    scope: 'YOU DECIDE THE NICHE',
    canvasMode: 'custom',
    accentTag: 'THINK BIGGER. WE FIGURE IT OUT AND SHIP IT.',
    chips: [
      { label: 'QR + NFC FLOWS', tag: 'HYBRID' },
      { label: 'INTERNAL TOOLS', tag: 'TAILORED' },
      { label: 'AI & WORKFLOWS', tag: 'FAST OPS' },
      { label: 'ANY IDEA', tag: 'FULL BUILD' },
    ],
  },
];

export const SERVICES_WORDS: ServiceWord[] = [
  { word: 'NFC CARDS', sub: 'Custom smart cards, review plates & instant B2B touchpoints.' },
  { word: 'DESIGN', sub: 'Logos, brand warfare, packaging, UI & visuals that punch through.' },
  { word: 'WEBSITES', sub: 'Animated flagship sites & high-speed landing machines.' },
  { word: 'SYSTEMS', sub: 'Portals, catalogs, menus, booking engines & custom business logic.' },
  { word: 'ANYTHING', sub: 'Got something weird, ambitious, or urgent? Bring it. We build it.' },
];

export const BASE_PILLARS = [
  {
    code: '01',
    title: 'PHYSICAL TO DIGITAL',
    detail: 'NFC hardware in your client’s hand triggering instant mobile experiences.',
  },
  {
    code: '02',
    title: 'DESIGN WITH TEETH',
    detail: 'Bold typography, sharp contrast, and zero safe corporate clichés.',
  },
  {
    code: '03',
    title: 'NO NICHE LOCK-IN',
    detail: 'Retail, hospitality, medical, corporate, tech, creators — we adapt and deliver.',
  },
];

export const NFC_SIM_MODES: NfcSimMode[] = [
  {
    id: 'lead',
    label: 'B2B LEAD CAPTURE',
    industryHint: 'EXEC / SALES / AGENCY',
    headline: 'TAP CARD → SAVE CONTACT + BOOK CALL IN 2 SECONDS',
    metric: '0.3s HANDSHAKE',
    actionLabel: 'VCF + WHATSAPP INSTANT',
    payload: [
      'Auto-saves company number (55 843 441) directly into phone contacts',
      'Opens instant WhatsApp / portfolio / proposal deck without typing',
      'Updates live remotely anytime without reprinting a single card',
    ],
  },
  {
    id: 'catalog',
    label: 'SMART CATALOG / MENU',
    industryHint: 'SHOWROOM / HOSPITALITY / RETAIL',
    headline: 'TAP TABLE OR PACKAGING → INTERACTIVE VISUAL EXPERIENCE',
    metric: '100% BRANDED',
    actionLabel: 'ZERO APP DOWNLOAD',
    payload: [
      'Custom dark-mode product showcase, service list, or interactive menu',
      'Direct order, table request, or quote trigger built into one screen',
      'Matched 1:1 to your brand colors, fonts, and sharp typography',
    ],
  },
  {
    id: 'custom',
    label: 'CUSTOM B2B WORKFLOW',
    industryHint: 'YOUR INDUSTRY HERE',
    headline: 'NAME THE PROBLEM → WE WIRE HARDWARE, DESIGN & CODE TOGETHER',
    metric: 'ZERO LIMITS',
    actionLabel: 'BUILT FOR YOU',
    payload: [
      'Google Review surge triggers, VIP access passes, or inventory check-ins',
      'Full custom web app, CRM hook, or automated customer onboarding',
      'If you can imagine it for your business in Sousse or anywhere, we ship it',
    ],
  },
];
