import { MessageSquare } from 'lucide-react';
import { SITE_COPY } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { BidiText } from './BidiText';

interface BaseOperationsProps {
  onOpenOrder: (productId?: string) => void;
}

/**
 * Direct Final CTA section ("جاهز؟" / "PRÊT ?"). Replaces the bulky 3-card block removed on mobile.
 */
export function BaseOperations({ onOpenOrder }: BaseOperationsProps) {
  const { lang } = useLanguage();
  const copy = SITE_COPY.finalCta;

  return (
    <section id="ready" className="final-cta">
      <div className="final-cta__inner">
        <h2 className="final-cta__heading" data-reveal="split">
          <BidiText text={copy.heading[lang]} />
        </h2>
        <p className="final-cta__line" data-reveal="split">
          <BidiText text={copy.line[lang]} />
        </p>
        <button
          type="button"
          className="final-cta__btn"
          onClick={() => onOpenOrder('a5-double')}
        >
          <MessageSquare size={18} />
          <span>
            <BidiText text={copy.button[lang]} />
          </span>
        </button>
        <p className="final-cta__trust">
          <BidiText text={copy.microTrust[lang]} />
        </p>
      </div>
    </section>
  );
}
