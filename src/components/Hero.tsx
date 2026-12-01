import { HERO_COPY, TAPGO_CONTACT } from '../data/tapgoContent';
import { HeroCanvas } from './HeroCanvas';
import { ScotchLink } from './ScotchLink';

interface HeroProps {
  ready: boolean;
  onOpenBrief: (preset?: string) => void;
}

/**
 * /01 Full-viewport Hero modeled after Propagande Studio's architectural grid:
 * Top metadata bar + full-bleed Funky Bird TapGo centerpiece over interactive halftone wave canvas.
 */
export function Hero({ ready, onOpenBrief }: HeroProps) {
  return (
    <section id="hero" className={`hero ${ready ? 'is-ready' : ''}`}>
      <HeroCanvas />

      <div className="hero__inner">
        <header className="hero__head">
          <a href="#hero" className="hero__mark" aria-label="TapGo Home">
            <img
              src="/assets/logo-wordmark-pink.png"
              alt="TapGo logo"
              className="hero__mark-img"
            />
          </a>

          <div className="hero__brand-col">
            <p className="hero__kicker">{TAPGO_CONTACT.brand}</p>
            <p className="hero__sub">{TAPGO_CONTACT.tagline}</p>
          </div>

          <div className="hero__infos">
            <p className="hero__info-line">{HERO_COPY.subCenterTop}</p>
            <p className="hero__info-line hero__info-line--muted">{HERO_COPY.subCenterBottom}</p>
          </div>

          <div className="hero__cta-col">
            <ScotchLink as="button" accent onClick={() => onOpenBrief('GENERAL B2B BUILD')}>
              {HERO_COPY.ctaLabel}
            </ScotchLink>
          </div>
        </header>

        {/* Centerpiece: True Funky Bird wordmark mask + aggressive halftone presence */}
        <div className="hero__center">
          <h1 className="sr-only">
            TapGo Smart Solutions — Aggressive B2B NFC Cards &amp; Full-Spectrum Digital Solutions in Sousse
          </h1>
          <div className="hero__wordmark-wrap" aria-hidden="true">
            <img
              src="/assets/logo-lockup-pink.png"
              alt=""
              className="hero__wordmark hero__wordmark--glow"
            />
            <img
              src="/assets/logo-lockup-mist.png"
              alt=""
              className="hero__wordmark hero__wordmark--mist"
            />
            <img
              src="/assets/logo-lockup-pink.png"
              alt="TapGo Smart Solutions"
              className="hero__wordmark hero__wordmark--main"
            />
          </div>
          <p className="hero__scream" data-reveal="hero">
            NFC CARDS // DESIGN // WEB // WHATEVER YOUR BUSINESS NEEDS TO DOMINATE.
          </p>
        </div>

        <div className="hero__bottom">
          <span className="hero__bottom-left">{HERO_COPY.scrollCue}</span>
          <a href={TAPGO_CONTACT.telHref} className="hero__bottom-phone">
            TEL // {TAPGO_CONTACT.phoneDisplay}
          </a>
          <span className="hero__bottom-right">/01</span>
        </div>
      </div>
    </section>
  );
}
