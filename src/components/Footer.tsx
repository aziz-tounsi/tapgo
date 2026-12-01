import { useState, type PointerEvent } from 'react';
import { TAPGO_CONTACT } from '../data/tapgoContent';
import { ScotchLink } from './ScotchLink';

interface FooterProps {
  onOpenBrief: (preset?: string) => void;
  onScrollTop: () => void;
}

/**
 * /06 Aggressive Direct Contact Footer + Distressed Giant Funky Bird TapGo Wordmark (Page 6 of PDF).
 */
export function Footer({ onOpenBrief, onScrollTop }: FooterProps) {
  const [spotX, setSpotX] = useState(50);

  const handleSpotlight = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotX(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100);
  };

  return (
    <footer id="contact" className="footer">
      <div className="footer__top">
        <span className="meta-index">/06</span>
        <h2 className="meta-label">CONTACT</h2>
        <span className="meta-kicker">{TAPGO_CONTACT.brand} — {TAPGO_CONTACT.city}</span>
      </div>

      <div className="footer__headline-row">
        <span className="footer__row-label">DIRECT LINE</span>
        <p className="footer__statement" data-reveal="split">
          Stop waiting on slow agencies.
          <br />
          Tell us what you want built.
        </p>
      </div>

      <div className="footer__contact-rows">
        <div className="footer__contact-row">
          <span className="footer__row-label">T:</span>
          <div className="footer__contact-value">
            <ScotchLink href={TAPGO_CONTACT.telHref} className="footer__big-link">
              {TAPGO_CONTACT.phoneIntl}
            </ScotchLink>
          </div>
        </div>

        <div className="footer__contact-row">
          <span className="footer__row-label">IG:</span>
          <div className="footer__contact-value">
            <ScotchLink
              href={TAPGO_CONTACT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__big-link"
            >
              {TAPGO_CONTACT.instagramHandle}
            </ScotchLink>
          </div>
        </div>

        <div className="footer__contact-row">
          <span className="footer__row-label">BRIEF:</span>
          <div className="footer__contact-value">
            <ScotchLink as="button" accent onClick={() => onOpenBrief('CUSTOM B2B PROJECT')} className="footer__big-link">
              SEND YOUR TARGET →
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
          <p className="footer__city">{TAPGO_CONTACT.city}</p>
        </div>

        <nav className="footer__col" aria-label="Section links">
          <ScotchLink href="#hero">INTRO</ScotchLink>
          <ScotchLink href="#about">THE WEAPON</ScotchLink>
          <ScotchLink href="#work">CAPABILITIES</ScotchLink>
          <ScotchLink href="#services">ARSENAL</ScotchLink>
          <ScotchLink href="#base">SOUSSE HQ</ScotchLink>
        </nav>

        <div className="footer__col">
          <ScotchLink
            href={TAPGO_CONTACT.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            INSTAGRAM ({TAPGO_CONTACT.instagramHandle})
          </ScotchLink>
          <ScotchLink
            href={TAPGO_CONTACT.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            WHATSAPP ({TAPGO_CONTACT.phoneDisplay})
          </ScotchLink>
          <ScotchLink href={TAPGO_CONTACT.telHref}>
            CALL DIRECT ({TAPGO_CONTACT.phoneRaw})
          </ScotchLink>
          <ScotchLink as="button" onClick={() => onOpenBrief('ANYTHING ELSE')}>
            CUSTOM BRIEF
          </ScotchLink>
        </div>
      </div>

      {/* Massive Edge-to-Edge Distressed Funky Bird TapGo Wordmark Spotlight (homage to PDF Page 6) */}
      <div
        className="footer__titan-wrap"
        onPointerMove={handleSpotlight}
        aria-hidden="true"
      >
        <div
          className="footer__titan-mask"
          style={{
            background: `radial-gradient(ellipse 68% 150% at ${spotX}% 50%, #e6eee5 0%, #ed018c 45%, rgba(230, 238, 229, 0.45) 95%)`,
          }}
        />
      </div>

      <div className="footer__credits">
        <span>TAPGO SMART SOLUTIONS</span>
        <span>SOUSSE, TUNISIA — {TAPGO_CONTACT.phoneDisplay}</span>
        <span>©TAPGO 2026</span>
        <ScotchLink as="button" onClick={onScrollTop}>
          BACK TO TOP ↑
        </ScotchLink>
      </div>
    </footer>
  );
}
