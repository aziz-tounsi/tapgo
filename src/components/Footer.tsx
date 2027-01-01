import { useState, type PointerEvent } from 'react';
import { SITE_COPY, TAPGO_CONTACT } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { ScotchLink } from './ScotchLink';
import { BidiText } from './BidiText';

interface FooterProps {
  onOpenBrief: (productId?: string, preset?: string) => void;
  onScrollTop: () => void;
}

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
      <div className="footer__bar">
        <a href={TAPGO_CONTACT.telHref} className="footer__big-link" dir="ltr">
          {TAPGO_CONTACT.phoneDisplay}
        </a>

        <div className="footer__links-row">
          <ScotchLink href="#products">
            <BidiText text={nav.products[lang]} />
          </ScotchLink>
          <ScotchLink href="#work">
            <BidiText text={nav.work[lang]} />
          </ScotchLink>
          <ScotchLink href="#services">
            <BidiText text={nav.services[lang]} />
          </ScotchLink>
          <ScotchLink
            href={TAPGO_CONTACT.instagramHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span dir="ltr">{TAPGO_CONTACT.instagramHandle}</span>
          </ScotchLink>
          <ScotchLink as="button" accent onClick={() => onOpenBrief('a5-double')}>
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
        <span>
          <BidiText text={copy.summary[lang]} />
        </span>
        <span className="footer__dev">
          <span>{copy.devLabel[lang]}</span>
          <ScotchLink
            href={copy.devUrl}
            target="_blank"
            rel="noopener noreferrer"
            accent
            className="footer__dev-link"
          >
            <span dir="ltr">{copy.devDomain}</span>
          </ScotchLink>
        </span>
        <ScotchLink as="button" onClick={onScrollTop}>
          <BidiText text={copy.backTop[lang]} />
        </ScotchLink>
      </div>
    </footer>
  );
}
