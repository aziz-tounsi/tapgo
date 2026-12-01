import { useState, type PointerEvent } from 'react';
import { SERVICES_WORDS } from '../data/tapgoContent';

interface ServicesStackProps {
  onOpenBrief: (preset?: string) => void;
}

/**
 * /04 Giant Stacked Services Typography (Pages 4-5 of PDF)
 * Features pointer-tracked halftone radial burst behind Funky Bird stacked titles.
 */
export function ServicesStack({ onOpenBrief }: ServicesStackProps) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50 });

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
      {/* Animated halftone radial burst behind stacked giant titles */}
      <div
        className="services__halo"
        aria-hidden="true"
        style={{
          background: `radial-gradient(circle 42vw at ${spot.x}% ${spot.y}%, rgba(237, 1, 140, 0.24), rgba(230, 238, 229, 0.08) 38%, rgba(5, 5, 5, 0) 72%)`,
        }}
      />
      <div className="services__halftone-dots" aria-hidden="true" />

      <div className="services__top">
        <h2 className="meta-label">CAPABILITIES</h2>
        <p className="meta-kicker">Pick one weapon or deploy the entire arsenal.</p>
        <span className="meta-index">/04</span>
      </div>

      <ul className="services__list">
        {SERVICES_WORDS.map((item, idx) => {
          const isActive = activeIdx === idx;
          return (
            <li
              key={item.word}
              className={`services__item ${isActive ? 'is-active' : ''} ${
                activeIdx !== null && !isActive ? 'is-dimmed' : ''
              }`}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
            >
              <button
                type="button"
                className="services__btn"
                onClick={() => onOpenBrief(item.word)}
                data-reveal="service-word"
              >
                <span className="services__word">{item.word}</span>
              </button>
              <span className="services__sub">{item.sub}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
