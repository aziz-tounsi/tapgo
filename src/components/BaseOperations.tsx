import { useState } from 'react';
import { BASE_PILLARS, TAPGO_CONTACT } from '../data/tapgoContent';
import { AmbientSlabCanvas } from './AmbientSlabCanvas';

/**
 * /05 Sousse Base of Operations (homage to PDF Page 5 motion-blur studio spread).
 */
export function BaseOperations() {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <section id="base" className="base">
      <div className="base__bg">
        <AmbientSlabCanvas mode="base" className="base__canvas" />
        <div className="base__vignette" />
      </div>

      <div className="base__inner">
        <div className="base__top">
          <span className="meta-index">/05</span>
          <span className="meta-label">{TAPGO_CONTACT.brand} HQ</span>
          <h2 className="meta-kicker">{TAPGO_CONTACT.city}</h2>
        </div>

        <p className="base__headline" data-reveal="split">
          Born in Sousse. Built for any business anywhere that demands speed, teeth, and zero-excuse execution.
        </p>

        {/* Interactive pillar zones floating over atmospheric scanline canvas */}
        <div className="base__pillars">
          {BASE_PILLARS.map((pillar, idx) => (
            <button
              key={pillar.code}
              type="button"
              className={`base__pillar ${activePillar === idx ? 'is-active' : ''}`}
              onMouseEnter={() => setActivePillar(idx)}
              onClick={() => setActivePillar(idx)}
            >
              <span className="base__pillar-code">/{pillar.code}</span>
              <span className="base__pillar-title">{pillar.title}</span>
              <span className="base__pillar-detail">{pillar.detail}</span>
            </button>
          ))}
        </div>

        <div className="base__coords">
          <span>TAPGO</span>
          <span>SOUSSE — TN</span>
          <a href={TAPGO_CONTACT.telHref}>{TAPGO_CONTACT.phoneIntl}</a>
          <a href={TAPGO_CONTACT.instagramHref} target="_blank" rel="noopener noreferrer">
            {TAPGO_CONTACT.instagramHandle}
          </a>
        </div>
      </div>
    </section>
  );
}
