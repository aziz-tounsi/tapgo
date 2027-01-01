import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'ar' | 'fr';

interface LanguageContextValue {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
}

const STORAGE_KEY = 'tapgo_lang_v2';

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'ar';
  const params = new URLSearchParams(window.location.search);
  const q = params.get('lang');
  if (q === 'ar' || q === 'fr') return q;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'fr') return saved;
  } catch {
    // Ignore storage access issues
  }

  const navLang = (navigator.language || '').toLowerCase();
  if (navLang.startsWith('fr')) return 'fr';
  return 'ar';
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'ar',
  dir: 'rtl',
  setLang: () => {},
  toggleLang: () => {},
});

const DOC_TITLES: Record<Lang, string> = {
  ar: 'TAPGO | ستاند NFC يجيبلك تقييمات 5 نجوم — سوسة، تونس',
  fr: 'TAPGO | Le support NFC qui vous donne des avis 5 étoiles — Sousse',
};

const DOC_DESCRIPTIONS: Record<Lang, string> = {
  ar: 'TapGo سوسة — ستاندات NFC لتقييمات Google والسوشيال ميديا (39 د.ت)، ستاند A5 مخصّص (59 د.ت)، باك DUO (69 د.ت)، ميدالية NFC (29 د.ت)، تصميم ومواقع. توصيل 8 د.ت لكامل تونس — هدية من 59 د.ت+.',
  fr: 'TapGo Sousse — Supports NFC Google & Social (39 DT), Grand Support A5 (59 DT), Pack DUO (69 DT), Porte-clés NFC (29 DT), Design & Web. Livraison 8 DT toute la Tunisie — offerte dès 59 DT.',
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);
  const dir: 'rtl' | 'ltr' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = DOC_TITLES[lang];

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', DOC_DESCRIPTIONS[lang]);

    const ogLocaleEl = document.querySelector('meta[property="og:locale"]');
    if (ogLocaleEl) ogLocaleEl.setAttribute('content', lang === 'ar' ? 'ar_TN' : 'fr_TN');

    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access issues
    }
  }, [lang, dir]);

  const setLang = (next: Lang) => {
    setLangState(next);
  };

  const toggleLang = () => {
    setLangState((prev) => (prev === 'ar' ? 'fr' : 'ar'));
  };

  return (
    <LanguageContext.Provider value={{ lang, dir, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
