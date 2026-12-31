import { ShoppingBag } from 'lucide-react';
import { SITE_COPY } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { BidiText } from './BidiText';

interface NavbarProps {
  onOpenOrder: (productId?: string) => void;
}

export function Navbar({ onOpenOrder }: NavbarProps) {
  const { lang, toggleLang } = useLanguage();

  // Only show the OTHER language (what the user switches TO)
  const targetLang = lang === 'ar' ? 'fr' : 'ar';
  const targetLabel = lang === 'ar' ? 'Français' : 'العربية';
  const targetAria = lang === 'ar' ? 'Passer en français' : 'التبديل إلى العربية';

  return (
    <header className="site-nav" role="banner">
      <div className="site-nav__inner">
        <a href="#hero" className="site-nav__brand" aria-label="TapGo">
          <img
            src="/assets/logo-wordmark-pink.png"
            alt="TapGo"
            className="site-nav__logo"
          />
        </a>

        <nav className="site-nav__links" aria-label="Navigation">
          <a href="#products" className="site-nav__link">
            <BidiText text={SITE_COPY.nav.products[lang]} />
          </a>
          <a href="#work" className="site-nav__link">
            <BidiText text={SITE_COPY.nav.work[lang]} />
          </a>
          <a href="#delivery" className="site-nav__link">
            <BidiText text={SITE_COPY.nav.delivery[lang]} />
          </a>
          <a href="#services" className="site-nav__link">
            <BidiText text={SITE_COPY.nav.services[lang]} />
          </a>
        </nav>

        <div className="site-nav__controls">
          <button
            type="button"
            className="lang-swipe-btn"
            onClick={toggleLang}
            aria-label={targetAria}
            dir="ltr"
          >
            <span className="lang-swipe-btn__dot" aria-hidden="true" />
            <span key={lang} className="lang-swipe-btn__label" lang={targetLang}>
              {targetLabel}
            </span>
            <span className="lang-swipe-btn__bar" aria-hidden="true" />
          </button>

          <button
            type="button"
            className="site-nav__order-btn"
            onClick={() => onOpenOrder('a5-double')}
          >
            <ShoppingBag size={14} />
            <span>
              <BidiText text={SITE_COPY.nav.order[lang]} />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
