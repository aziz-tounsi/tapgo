import { MANIFESTO_COPY } from '../data/tapgoContent';
import { AmbientSlabCanvas } from './AmbientSlabCanvas';

interface ManifestoAndReelProps {
  onOpenSim: () => void;
}

/**
 * /02 Manifesto Statement + Golden-Ratio Asymmetric Showreel / Interactive Tap Demo Trigger.
 */
export function ManifestoAndReel({ onOpenSim }: ManifestoAndReelProps) {
  return (
    <section id="about" className="manifesto">
      <div className="manifesto__top">
        <span className="meta-index">{MANIFESTO_COPY.indicator}</span>
        <h2 className="meta-label">{MANIFESTO_COPY.label}</h2>
        <p className="meta-kicker">{MANIFESTO_COPY.kicker}</p>
      </div>

      <p className="manifesto__statement" data-reveal="split">
        {MANIFESTO_COPY.statement}
      </p>

      <div className="manifesto__reel">
        <div className="manifesto__reel-meta">
          <h3 className="manifesto__reel-title">{MANIFESTO_COPY.reelTitle}</h3>
          <p className="manifesto__reel-years">{MANIFESTO_COPY.reelYears}</p>
          <p className="manifesto__reel-hint">
            Click to test how a physical TapGo card triggers any digital workflow in 0.3 seconds.
          </p>
        </div>

        <button
          type="button"
          className="manifesto__reel-frame"
          onClick={onOpenSim}
          aria-label="Launch Interactive TapGo NFC and Digital Demo"
        >
          <AmbientSlabCanvas mode="reel" className="manifesto__reel-canvas" />
          <span className="reel-marquee" aria-hidden="true">
            <span className="reel-marquee__track">
              <span className="reel-marquee__item">{MANIFESTO_COPY.reelCta}</span>
              <span className="reel-marquee__item">{MANIFESTO_COPY.reelCta}</span>
              <span className="reel-marquee__item">{MANIFESTO_COPY.reelCta}</span>
              <span className="reel-marquee__item">{MANIFESTO_COPY.reelCta}</span>
            </span>
          </span>
        </button>
      </div>
    </section>
  );
}
