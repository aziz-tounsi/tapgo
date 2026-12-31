import { Truck, ArrowDown, MessageSquare } from 'lucide-react';
import { SITE_COPY, TAPGO_CONTACT } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { HeroCanvas } from './HeroCanvas';
import { ScotchLink } from './ScotchLink';
import { BidiText } from './BidiText';

interface HeroProps {
  ready: boolean;
  onOpenOrder: (productId?: string) => void;
}

export function Hero({ ready, onOpenOrder }: HeroProps) {
  const { lang } = useLanguage();
  const copy = SITE_COPY.hero;

  return (
    <section id="hero" className={`hero ${ready ? 'is-ready' : ''}`}>
      <HeroCanvas />

      <div className="hero__inner">
        <div className="hero__center">
          <h1 className="sr-only">
            {TAPGO_CONTACT.brand} — {copy.scream[lang]}
          </h1>

          <div className="hero__delivery-pill bounce-pill">
            <Truck size={14} />
            <span>
              <BidiText text={copy.deliveryBadge[lang]} />
            </span>
          </div>

          <div className="hero__wordmark-wrap" aria-hidden="true">
            <img
              src="/assets/logo-lockup-pink.png"
              alt=""
              className="hero__wordmark hero__wordmark--glow"
            />
            <img
              src="/assets/logo-lockup-pink.png"
              alt="TapGo Smart Solutions"
              className="hero__wordmark hero__wordmark--main"
            />
          </div>

          <p className="hero__scream" data-reveal="hero">
            <BidiText text={copy.scream[lang]} />
          </p>

          <div className="hero__actions">
            <a href="#products" className="hero__btn hero__btn--primary">
              <span>
                <BidiText text={copy.ctaProducts[lang]} />
              </span>
              <ArrowDown size={16} />
            </a>

            <ScotchLink
              as="button"
              accent
              className="hero__btn hero__btn--ghost"
              onClick={() => onOpenOrder('google-stand')}
            >
              <MessageSquare size={15} />
              <span>
                <BidiText text={copy.ctaOrder[lang]} />
              </span>
            </ScotchLink>
          </div>
        </div>

        <div className="hero__bottom">
          <span className="hero__bottom-left">
            <BidiText text={copy.scrollCue[lang]} />
          </span>
          <a href={TAPGO_CONTACT.telHref} className="hero__bottom-phone" dir="ltr">
            {copy.telLabel[lang]} // {TAPGO_CONTACT.phoneDisplay}
          </a>
          <span className="hero__bottom-right" dir="ltr">
            /01
          </span>
        </div>
      </div>
    </section>
  );
}
