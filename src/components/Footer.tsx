import { useState, type PointerEvent } from 'react';
import { SITE_COPY, TAPGO_CONTACT } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { ScotchLink } from './ScotchLink';
import { BidiText } from './BidiText';

interface FooterProps {
  onOpenBrief: (productId?: string, preset?: string) => void;
  onScrollTop: () => void;
}

/**
 * /06 Direct Contact Footer + Giant Spotlight TapGo Wordmark.
 */
export function Footer({ onOpenBrief, onScrollTop }: FooterProps) {
  const { lang } = useLanguage();
  const [spotX, setSpotX] = useState(50);
  const copy = SITE_COPY.footer;
  const nav = SITE_COPY.nav;

  const handleSpotlight = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotX(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100);
  };

  return (
    <footer id="contact" className="footer">
      <div className="footer__top">
        <span className="meta-index" dir="ltr">
          {copy.index}
        </span>
        <h2 className="meta-label">
          <BidiText text={copy.label[lang]} />
        </h2>
        <span className="meta-kicker">
          {TAPGO_CONTACT.brand} — <BidiText text={TAPGO_CONTACT.cityRaw[lang]} />
        </span>
      </div>

      <div className="footer__headline-row">
        <span className="footer__row-label">
          <BidiText text={copy.directLine[lang]} />
        </span>
        <p className="footer__statement" data-reveal="split">
          <BidiText text={copy.statement1[lang]} />
          <br />
          <BidiText text={copy.statement2[lang]} />
        </p>
      </div>

      <div className="footer__contact-rows">
        <div className="footer__contact-row">
          <span className="footer__row-label" dir="ltr">
            T:
          </span>
          <div className="footer__contact-value">
            <ScotchLink href={TAPGO_CONTACT.telHref} className="footer__big-link" dir="ltr">
              {TAPGO_CONTACT.phoneIntl}
            </ScotchLink>
          </div>
        </div>

        <div className="footer__contact-row">
          <span className="footer__row-label" dir="ltr">
            IG:
          </span>
          <div className="footer__contact-value">
            <ScotchLink
              href={TAPGO_CONTACT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__big-link"
              dir="ltr"
            >
              {TAPGO_CONTACT.instagramHandle}
            </ScotchLink>
          </div>
        </div>

        <div className="footer__contact-row">
          <span className="footer__row-label" dir="ltr">
            WA:
          </span>
          <div className="footer__contact-value">
            <ScotchLink
              as="button"
              accent
              onClick={() => onOpenBrief('google-stand')}
              className="footer__big-link"
            >
              <BidiText text={copy.sendTarget[lang]} />
            </ScotchLink>
          </div>
        </div>
      </div>

      <div className="footer__rule" />

      <div className="footer__nav-grid">
        <div className="footer__mark-wrap">
          <img
            src="/assets/logo-wordmark-mist.png"
            alt="TapGo Smart Solutions"
            className="footer__mark"
          />
          <p className="footer__city">
            <BidiText text={TAPGO_CONTACT.cityRaw[lang]} />
          </p>
        </div>

        <nav className="footer__col" aria-label="Section links">
          <ScotchLink href="#products">
            <BidiText text={nav.products[lang]} />
          </ScotchLink>
          <ScotchLink href="#work">
            <BidiText text={nav.work[lang]} />
          </ScotchLink>
          <ScotchLink href="#delivery">
            <BidiText text={nav.delivery[lang]} />
          </ScotchLink>
          <ScotchLink href="#demo">
            <BidiText text={nav.demo[lang]} />
          </ScotchLink>
          <ScotchLink href="#services">
            <BidiText text={nav.services[lang]} />
          </ScotchLink>
        </nav>

        <div className="footer__col">
          <ScotchLink
            href={TAPGO_CONTACT.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span dir="ltr">INSTAGRAM ({TAPGO_CONTACT.instagramHandle})</span>
          </ScotchLink>
          <ScotchLink
            href={TAPGO_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span dir="ltr">WHATSAPP ({TAPGO_CONTACT.phoneDisplay})</span>
          </ScotchLink>
          <ScotchLink href={TAPGO_CONTACT.telHref}>
            <BidiText text={`${SITE_COPY.hero.telLabel[lang]} (${TAPGO_CONTACT.phoneRaw})`} />
          </ScotchLink>
          <ScotchLink as="button" onClick={() => onOpenBrief('custom-bundle')}>
            <BidiText text={nav.order[lang]} />
          </ScotchLink>
        </div>
      </div>

      <div className="footer__titan-wrap" onPointerMove={handleSpotlight} aria-hidden="true">
        <div
          className="footer__titan-mask"
          style={{
            background: `radial-gradient(ellipse 68% 150% at ${spotX}% 50%, #e6eee5 0%, #ed018c 45%, rgba(230, 238, 229, 0.45) 95%)`,
          }}
        />
      </div>

      <div className="footer__credits">
        <span dir="ltr">{copy.creditsBrand[lang]}</span>
        <span>
          <BidiText text={copy.creditsCity[lang]} />
        </span>
        <span dir="ltr">©TAPGO 2026</span>
        <ScotchLink as="button" onClick={onScrollTop}>
          <BidiText text={copy.backTop[lang]} />
        </ScotchLink>
      </div>
    </footer>
  );
}
