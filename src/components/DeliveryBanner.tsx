import { Truck, Banknote, Sparkles, Clock } from 'lucide-react';
import { SITE_COPY } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';

const ICONS = [Truck, Banknote, Sparkles, Clock];

export function DeliveryBanner() {
  const { lang } = useLanguage();
  const copy = SITE_COPY.delivery;

  return (
    <section id="delivery" className="delivery-strip" aria-label={copy.badge[lang]}>
      <div className="delivery-strip__header">
        <div className="delivery-strip__pill bounce-pill">
          <Truck size={15} />
          <span>{copy.badge[lang]}</span>
        </div>
        <h2 className="delivery-strip__headline" data-reveal="split">
          {copy.headline[lang]}
        </h2>
      </div>

      <div className="delivery-strip__grid">
        {copy.pillars.map((pillar, idx) => {
          const Icon = ICONS[idx % ICONS.length];
          return (
            <div key={pillar.code} className="delivery-card" data-reveal="bounce-card">
              <div className="delivery-card__top">
                <span className="delivery-card__code">/{pillar.code}</span>
                <span className="delivery-card__icon">
                  <Icon size={17} />
                </span>
              </div>
              <h3 className="delivery-card__title">{pillar.title[lang]}</h3>
              <p className="delivery-card__desc">{pillar.desc[lang]}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
