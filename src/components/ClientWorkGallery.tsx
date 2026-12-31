import { useEffect, useState } from 'react';
import { Expand, X, ArrowUpRight, ArrowUpLeft, Hand } from 'lucide-react';
import { PAID_WORKS, SITE_COPY, type PaidWorkItem } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { useHoldBounce } from '../hooks/useHoldBounce';
import { BidiText } from './BidiText';

interface ClientWorkGalleryProps {
  onOrderSimilar: (productId: string, refClient: string) => void;
  onLightboxChange?: (open: boolean) => void;
}

type FilterMode = 'all' | 'a5' | 'small';

function WorkCard({
  item,
  index,
  onSelect,
}: {
  item: PaidWorkItem;
  index: number;
  onSelect: (item: PaidWorkItem) => void;
}) {
  const { lang } = useLanguage();
  const { bounceProps, bounceClass, isHolding } = useHoldBounce();

  return (
    <article
      className={`work-card ${bounceClass}`}
      style={{ '--bounce-delay': `${(index % 4) * 0.45}s` } as React.CSSProperties}
      data-reveal="bounce-card"
      {...bounceProps}
    >
      <button
        type="button"
        className="work-card__trigger"
        onClick={() => onSelect(item)}
        aria-label={`${item.client} — ${item.productType[lang]}`}
      >
        <div className="work-card__media">
          <img
            src={item.image}
            alt={`${item.client} — ${item.productType[lang]}`}
            className="work-card__img"
            loading="lazy"
          />
          <div className="work-card__overlay" />

          <div className="work-card__top-tags">
            <span className="work-card__tag work-card__tag--type">
              <BidiText text={item.productType[lang]} />
            </span>
            <span className="work-card__tag work-card__tag--price" dir="ltr">
              {item.priceLabel[lang]}
            </span>
          </div>

          <span className="work-card__zoom-icon" aria-hidden="true">
            <Expand size={16} />
          </span>

          {isHolding && (
            <span className="work-card__hold-pill" dir="ltr">
              <Hand size={12} /> HOLD
            </span>
          )}
        </div>

        <div className="work-card__info">
          <span className="work-card__sector">
            <BidiText text={item.sector[lang]} />
          </span>
          <h4 className="work-card__client" dir="ltr">
            {item.client}
          </h4>
          <p className="work-card__features">
            <BidiText text={item.features[lang]} />
          </p>
        </div>
      </button>
    </article>
  );
}

export function ClientWorkGallery({ onOrderSimilar, onLightboxChange }: ClientWorkGalleryProps) {
  const { lang, dir } = useLanguage();
  const [filter, setFilter] = useState<FilterMode>('all');
  const [selected, setSelected] = useState<PaidWorkItem | null>(null);
  const copy = SITE_COPY.work;

  useEffect(() => {
    onLightboxChange?.(selected !== null);
  }, [selected, onLightboxChange]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const filtered =
    filter === 'all' ? PAID_WORKS : PAID_WORKS.filter((w) => w.category === filter);

  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="work" className="work-section" aria-label={copy.label[lang]}>
      <div className="section-top">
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

      <div className="work-section__head">
        <div className="work-section__titles">
          <h3 className="work-section__heading" data-reveal="split">
            <BidiText text={copy.heading[lang]} />
          </h3>
          <p className="work-section__sub" data-reveal="split">
            <BidiText text={copy.subheading[lang]} />
          </p>
        </div>

        <div className="work-filters" role="tablist" aria-label="Filter client installations">
          {(['all', 'a5', 'small'] as FilterMode[]).map((fKey) => (
            <button
              key={fKey}
              type="button"
              role="tab"
              aria-selected={filter === fKey}
              className={`work-filter-btn ${filter === fKey ? 'is-active' : ''}`}
              onClick={() => setFilter(fKey)}
            >
              <BidiText text={copy.filters[fKey][lang]} />
            </button>
          ))}
        </div>
      </div>

      <div className="work-grid">
        {filtered.map((item, idx) => (
          <WorkCard
            key={item.id}
            item={item}
            index={idx}
            onSelect={(workItem) => setSelected(workItem)}
          />
        ))}
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selected.client}
          onClick={() => setSelected(null)}
        >
          <div
            className="work-lightbox"
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="work-lightbox__close"
              onClick={() => setSelected(null)}
              aria-label={copy.closeModal[lang]}
            >
              <X size={20} />
            </button>

            <div className="work-lightbox__media">
              <img
                src={selected.image}
                alt={selected.client}
                className="work-lightbox__img"
              />
            </div>

            <div className="work-lightbox__body">
              <div className="work-lightbox__tags">
                <span className="work-card__tag work-card__tag--type">
                  <BidiText text={selected.productType[lang]} />
                </span>
                <span className="work-card__tag work-card__tag--price" dir="ltr">
                  {selected.priceLabel[lang]}
                </span>
              </div>

              <span className="work-lightbox__sector">
                <BidiText text={selected.sector[lang]} />
              </span>
              <h4 className="work-lightbox__client" dir="ltr">
                {selected.client}
              </h4>
              <p className="work-lightbox__desc">
                <BidiText text={selected.features[lang]} />
              </p>

              <button
                type="button"
                className="work-lightbox__cta"
                onClick={() => {
                  const prodId = selected.category === 'a5' ? 'a5-double' : 'google-stand';
                  const clientRef = selected.client;
                  setSelected(null);
                  onOrderSimilar(prodId, clientRef);
                }}
              >
                <span>
                  <BidiText text={copy.orderSimilar[lang]} />
                </span>
                <ArrowIcon size={17} />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
