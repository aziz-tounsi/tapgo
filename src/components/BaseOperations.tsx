import { useState } from 'react';
import { SITE_COPY, TAPGO_CONTACT } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { AmbientSlabCanvas } from './AmbientSlabCanvas';

/**
 * /06 Sousse HQ & Nationwide Delivery Pillars.
 */
export function BaseOperations() {
  const { lang } = useLanguage();
  const [activePillar, setActivePillar] = useState(0);
  const copy = SITE_COPY.base;

  return (
    <section id="base" className="base">
      <div className="base__bg">
        <AmbientSlabCanvas mode="base" className="base__canvas" />
        <div className="base__vignette" />
      </div>

      <div className="base__inner">
        <div className="base__top">
          <span className="meta-index" dir="ltr">
            /05+
          </span>
          <span className="meta-label">{copy.label[lang]}</span>
          <h2 className="meta-kicker">{TAPGO_CONTACT.cityRaw[lang]}</h2>
        </div>

        <p className="base__headline" data-reveal="split">
          {copy.headline[lang]}
        </p>

        <div className="base__pillars">
          {copy.pillars.map((pillar, idx) => (
            <button
              key={pillar.code}
              type="button"
              className={`base__pillar ${activePillar === idx ? 'is-active' : ''}`}
              onMouseEnter={() => setActivePillar(idx)}
              onClick={() => setActivePillar(idx)}
            >
              <span className="base__pillar-code" dir="ltr">
                /{pillar.code}
              </span>
              <span className="base__pillar-title">{pillar.title[lang]}</span>
              <span className="base__pillar-detail">{pillar.detail[lang]}</span>
            </button>
          ))}
        </div>

        <div className="base__coords">
          <span>TAPGO</span>
          <span>{TAPGO_CONTACT.cityRaw[lang]}</span>
          <a href={TAPGO_CONTACT.telHref} dir="ltr">
            {TAPGO_CONTACT.phoneIntl}
          </a>
          <a href={TAPGO_CONTACT.instagramHref} target="_blank" rel="noopener noreferrer" dir="ltr">
            {TAPGO_CONTACT.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
