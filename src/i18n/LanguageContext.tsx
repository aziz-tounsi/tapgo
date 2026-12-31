import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'ar' | 'fr' | 'en';

interface LanguageContextValue {
  lang: Lang;
  dir: 'rtl' | 'ltr';
  setLang: (lang: Lang) => void;
}

const STORAGE_KEY = 'tapgo_lang_v1';

function detectInitialLang(): Lang {
  if (typeof window === 'undefined') return 'fr';
  const params = new URLSearchParams(window.location.search);
  const q = params.get('lang');
  if (q === 'ar' || q === 'fr' || q === 'en') return q;

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'fr' || saved === 'en') return saved;
  } catch {
    // Ignore storage access issues
  }

  const navLang = (navigator.language || '').toLowerCase();
  if (navLang.startsWith('ar')) return 'ar';
  if (navLang.startsWith('fr')) return 'fr';
  return 'en';
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  dir: 'ltr',
  setLang: () => {},
});

const DOC_TITLES: Record<Lang, string> = {
  ar: 'TAPGO | ستاندات وميداليات NFC، تصميم ومواقع — سوسة، تونس',
  fr: 'TAPGO | Supports & Porte-clés NFC, Design & Web — Sousse, Tunisie',
  en: 'TAPGO | NFC Stands, Keychains, Design & Web — Sousse, Tunisia',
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

  return (
    <LanguageContext.Provider value={{ lang, dir, setLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
