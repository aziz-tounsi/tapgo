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
  ar: 'TAPGO | ستاند NFC يجيبلك تقييمات 5 نجوم — سوسة',
  fr: 'TAPGO | Le support NFC qui vous donne des avis 5 étoiles — Sousse',
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitialLang);
  const dir: 'rtl' | 'ltr' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    document.title = DOC_TITLES[lang];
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
