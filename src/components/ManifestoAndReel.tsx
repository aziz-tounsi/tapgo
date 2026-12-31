import { VolumeX, Smartphone } from 'lucide-react';
import { SITE_COPY } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { AmbientSlabCanvas } from './AmbientSlabCanvas';
import { BidiText } from './BidiText';

interface ManifestoAndReelProps {
  onOpenSim: () => void;
}

/**
 * /04 Real NFC Concept Video (Auto-playing, Looping, Muted) + Interactive Tap Demo Trigger.
 */
export function ManifestoAndReel({ onOpenSim }: ManifestoAndReelProps) {
  const { lang } = useLanguage();
  const copy = SITE_COPY.manifesto;

  return (
    <section id="demo" className="manifesto">
      <div className="manifesto__top">
        <span className="meta-index" dir="ltr">
          {copy.indicator}
        </span>
        <h2 className="meta-label">
          <BidiText text={copy.label[lang]} />
        </h2>
        <p className="meta-kicker">
          <BidiText text={copy.kicker[lang]} />
        </p>
      </div>

      <p className="manifesto__statement" data-reveal="split">
        <BidiText text={copy.statement[lang]} />
      </p>

      <div className="manifesto__reel">
        <div className="manifesto__reel-meta">
          <h3 className="manifesto__reel-title">
            <BidiText text={copy.reelTitle[lang]} />
          </h3>
          <p className="manifesto__reel-years" dir="ltr">
            {copy.reelYears[lang]}
          </p>
          <p className="manifesto__reel-hint">
            <BidiText text={copy.reelHint[lang]} />
          </p>
          <p className="manifesto__video-caption">
            <Smartphone size={15} />
            <span>
              <BidiText text={copy.videoCaption[lang]} />
            </span>
          </p>
        </div>

        <div className="manifesto__media-split">
          <div className="nfc-video-card" data-reveal="bounce-card">
            <div className="nfc-video-card__badge">
              <VolumeX size={13} />
              <span>
                <BidiText text={copy.videoBadge[lang]} />
              </span>
            </div>
            <video
              className="nfc-video-card__player"
              src="/assets/nfc-demo.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              aria-label={copy.videoCaption[lang]}
            />
          </div>

          <button
            type="button"
            className="manifesto__reel-frame"
            onClick={onOpenSim}
            aria-label={copy.reelCta[lang]}
          >
            <AmbientSlabCanvas mode="reel" className="manifesto__reel-canvas" />
            <span className="reel-marquee" aria-hidden="true">
              <span className="reel-marquee__track">
                <span className="reel-marquee__item">
                  <BidiText text={copy.reelCta[lang]} />
                </span>
                <span className="reel-marquee__item">
                  <BidiText text={copy.reelCta[lang]} />
                </span>
                <span className="reel-marquee__item">
                  <BidiText text={copy.reelCta[lang]} />
                </span>
                <span className="reel-marquee__item">
                  <BidiText text={copy.reelCta[lang]} />
                </span>
              </span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
