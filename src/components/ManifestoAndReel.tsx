import { VolumeX } from 'lucide-react';
import { SITE_COPY } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { BidiText } from './BidiText';

/**
 * /03 Pure NFC Video Proof Section (no fake simulator/demo card).
 */
export function ManifestoAndReel() {
  const { lang } = useLanguage();
  const copy = SITE_COPY.video;

  return (
    <section id="demo" className="video-proof">
      <div className="section-top">
        <span className="meta-index" dir="ltr">
          {copy.indicator}
        </span>
        <h2 className="meta-label">
          <BidiText text={copy.label[lang]} />
        </h2>
      </div>

      <div className="video-proof__grid">
        <div className="video-proof__copy">
          <h3 className="video-proof__heading" data-reveal="split">
            <BidiText text={copy.heading[lang]} />
          </h3>
          <p className="video-proof__line" data-reveal="split">
            <BidiText text={copy.line[lang]} />
          </p>
        </div>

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
            aria-label={copy.heading[lang]}
          />
        </div>
      </div>
    </section>
  );
}
