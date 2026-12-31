import { useState } from 'react';
import { Check, Sparkles, Truck, ArrowUpRight, ArrowUpLeft, Layers } from 'lucide-react';
import { PRODUCTS, SITE_COPY, type ProductItem } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { useHoldBounce } from '../hooks/useHoldBounce';
import { BidiText } from './BidiText';

interface ProductsCatalogProps {
  onOrderProduct: (productId: string, variantLabel?: string) => void;
}

function ProductCard({
  product,
  index,
  onOrderProduct,
}: {
  product: ProductItem;
  index: number;
  onOrderProduct: (productId: string, variantLabel?: string) => void;
}) {
  const { lang, dir } = useLanguage();
  const { bounceProps, bounceClass } = useHoldBounce();
  const [activeVariantIdx, setActiveVariantIdx] = useState(0);
  const copy = SITE_COPY.catalog;

  const variants = product.variants ?? [];
  const currentVariant = variants[activeVariantIdx];
  const displayPrimaryImg = currentVariant ? currentVariant.image : product.primaryImage;
  const displaySecondaryImg =
    variants.length > 1
      ? variants[(activeVariantIdx + 1) % variants.length].image
      : product.secondaryImage;

  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <article
      className={`product-card ${product.featured ? 'product-card--featured' : ''} ${bounceClass}`}
      style={{ '--stagger': `${index * 0.25}s` } as React.CSSProperties}
      data-reveal="bounce-card"
      {...bounceProps}
    >
      <div className="product-card__media">
        <img
          src={displayPrimaryImg}
          alt={product.name[lang]}
          className="product-card__img product-card__img--primary"
          loading={index === 0 ? 'eager' : 'lazy'}
        />
        <img
          src={displaySecondaryImg}
          alt=""
          aria-hidden="true"
          className="product-card__img product-card__img--secondary"
          loading="lazy"
        />

        <div className="product-card__badges">
          <span className="product-card__badge product-card__badge--accent">
            {product.featured && <Sparkles size={12} />}
            <BidiText text={product.badge[lang]} />
          </span>
          <span className="product-card__badge product-card__badge--shipping">
            <Truck size={12} />
            <BidiText text={copy.deliveryPill[lang]} />
          </span>
        </div>

        <div className="product-card__price-float bounce-pill">
          <span className="product-card__price-num" dir="ltr">
            {product.priceDt}
          </span>
          <span className="product-card__price-cur">{copy.currency[lang]}</span>
        </div>
      </div>

      {variants.length > 0 && (
        <div className="product-card__variants" aria-label={product.exampleNote[lang]}>
          <span className="product-card__variants-hint">
            <Layers size={12} />
            <BidiText text={product.exampleNote[lang]} />
          </span>
          <div className="product-card__variant-pills">
            {variants.map((v, vIdx) => (
              <button
                key={v.id}
                type="button"
                className={`variant-pill ${vIdx === activeVariantIdx ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveVariantIdx(vIdx);
                }}
              >
                <BidiText text={v.label[lang]} />
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__code" dir="ltr">
            /{product.code}
          </span>
          <span className="product-card__size">
            <BidiText text={product.sizeTag[lang]} />
          </span>
        </div>

        <h3 className="product-card__title">
          <BidiText text={product.name[lang]} />
        </h3>
        <p className="product-card__desc">
          <BidiText text={product.shortDesc[lang]} />
        </p>

        <ul className="product-card__specs">
          {product.specs[lang].map((spec) => (
            <li key={spec} className="product-card__spec">
              <Check size={14} className="product-card__check" />
              <span>
                <BidiText text={spec} />
              </span>
            </li>
          ))}
        </ul>

        <div className="product-card__footer">
          <div className="product-card__price-row">
            <strong className="product-card__price-inline" dir="ltr">
              {product.priceDt} {copy.currency[lang]}
            </strong>
            <span className="product-card__ship-sub">
              <BidiText text={copy.deliveryPill[lang]} />
            </span>
          </div>

          <button
            type="button"
            className="product-card__cta"
            onClick={() =>
              onOrderProduct(product.id, currentVariant ? currentVariant.label[lang] : undefined)
            }
          >
            <span>
              <BidiText text={product.cta[lang]} />
            </span>
            <ArrowIcon size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProductsCatalog({ onOrderProduct }: ProductsCatalogProps) {
  const { lang } = useLanguage();
  const copy = SITE_COPY.catalog;

  return (
    <section id="products" className="catalog-section" aria-label={copy.label[lang]}>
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

      <div className="catalog-section__intro">
        <h3 className="catalog-section__heading" data-reveal="split">
          <BidiText text={copy.heading[lang]} />
        </h3>
        <p className="catalog-section__sub" data-reveal="split">
          <BidiText text={copy.subheading[lang]} />
        </p>
      </div>

      <div className="catalog-grid">
        {PRODUCTS.map((product, idx) => (
          <ProductCard
            key={product.id}
            product={product}
            index={idx}
            onOrderProduct={onOrderProduct}
          />
        ))}
      </div>
    </section>
  );
}
