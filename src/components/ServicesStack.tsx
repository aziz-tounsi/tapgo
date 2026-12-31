import { useState, type PointerEvent } from 'react';
import { SITE_COPY } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { BidiText } from './BidiText';

interface ServicesStackProps {
  onOpenBrief: (productId?: string, preset?: string) => void;
}

/**
 * /04 Clean Stacked Services Typography — ZERO multi-line eye-clutter subtitles.
 */
export function ServicesStack({ onOpenBrief }: ServicesStackProps) {
  const { lang } = useLanguage();
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  const copy = SITE_COPY.services;

  const handleMove = (e: PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    setSpot({ x, y });
  };

  return (
    <section
      id="services"
      className="services"
      onPointerMove={handleMove}
      onPointerLeave={() => setActiveIdx(null)}
    >
      <div
        className="services__halo"
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle 42vw at ${spot.x}% ${spot.y}%, rgba(237, 1, 140, 0.22), rgba(230, 238, 229, 0.06) 38%, rgba(5, 5, 5, 0) 72%)`,
        }}
      />
      <div className="services__halftone-dots" aria-hidden="true" />

      <div className="services__top">
        <span className="meta-index" dir="ltr">
          {copy.indicator}
        </span>
        <h2 className="meta-label">
          <BidiText text={copy.label[lang]} />
        </h2>
        <p className="services__heading">
          <BidiText text={copy.heading[lang]} />
        </p>
      </div>

      <ul className="services__list">
        {copy.items.map((item, idx) => {
          const isActive = activeIdx === idx;
          return (
            <li
              key={item.id}
              className={`services__item ${isActive ? 'is-active' : ''} ${
                activeIdx !== null && !isActive ? 'is-dimmed' : ''
              }`}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
            >
              <button
                type="button"
                className="services__btn"
                onClick={() => onOpenBrief(item.productId, item.title[lang])}
                data-reveal="service-word"
              >
                <span className="services__word">
                  <BidiText text={item.title[lang]} />
                </span>
                <span className="services__pill">
                  <BidiText text={item.tag[lang]} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
