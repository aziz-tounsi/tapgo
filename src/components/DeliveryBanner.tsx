import { SITE_COPY } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { BidiText } from './BidiText';

/**
 * Desktop-only 4-point trust strip (hidden on mobile per user feedback).
 */
export function DeliveryBanner() {
  const { lang } = useLanguage();
  const items = SITE_COPY.trustStrip.items;

  return (
    <section id="delivery" className="trust-strip" aria-label={SITE_COPY.nav.delivery[lang]}>
      <div className="trust-strip__row">
        {items.map((item, idx) => (
          <div key={idx} className="trust-strip__item">
            <span className="trust-strip__num" dir="ltr">
              0{idx + 1}
            </span>
            <span className="trust-strip__text">
              <BidiText text={item[lang]} />
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
