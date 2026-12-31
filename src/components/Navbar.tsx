import { ShoppingBag } from 'lucide-react';
import { SITE_COPY } from '../data/tapgoContent';
import { useLanguage, type Lang } from '../i18n/LanguageContext';
import { BidiText } from './BidiText';

interface NavbarProps {
  onOpenOrder: (productId?: string) => void;
}

const LANG_OPTIONS: { id: Lang; label: string; aria: string }[] = [
  { id: 'ar', label: 'عربي', aria: 'التبديل إلى العربية' },
  { id: 'fr', label: 'FR', aria: 'Passer en français' },
  { id: 'en', label: 'EN', aria: 'Switch to English' },
];

export function Navbar({ onOpenOrder }: NavbarProps) {
  const { lang, setLang } = useLanguage();

  return (
    <header className="site-nav" role="banner">
      <div className="site-nav__inner">
        <a href="#hero" className="site-nav__brand" aria-label="TapGo Home">
          <img
            src="/assets/logo-wordmark-pink.png"
            alt="TapGo"
            className="site-nav__logo"
          />
        </a>

        <nav className="site-nav__links" aria-label="Primary navigation">
          <a href="#products" className="site-nav__link">
            <BidiText text={SITE_COPY.nav.products[lang]} />
          </a>
          <a href="#work" className="site-nav__link">
            <BidiText text={SITE_COPY.nav.work[lang]} />
          </a>
          <a href="#delivery" className="site-nav__link">
            <BidiText text={SITE_COPY.nav.delivery[lang]} />
          </a>
          <a href="#demo" className="site-nav__link">
            <BidiText text={SITE_COPY.nav.demo[lang]} />
          </a>
          <a href="#services" className="site-nav__link">
            <BidiText text={SITE_COPY.nav.services[lang]} />
          </a>
        </nav>

        <div className="site-nav__controls">
          <div className="lang-switcher" role="group" aria-label="Language switcher">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`lang-switcher__btn ${lang === opt.id ? 'is-active' : ''}`}
                onClick={() => setLang(opt.id)}
                aria-label={opt.aria}
                aria-pressed={lang === opt.id}
                lang={opt.id}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="site-nav__order-btn"
            onClick={() => onOpenOrder('google-stand')}
          >
            <ShoppingBag size={15} />
            <span>
              <BidiText text={SITE_COPY.nav.order[lang]} />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
