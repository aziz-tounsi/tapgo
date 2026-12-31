import { useEffect, useRef, useState } from 'react';
import { Check, ArrowUpRight, ArrowUpLeft } from 'lucide-react';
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
  const [activeIdx, setActiveIdx] = useState(0);
  const pauseUntilRef = useRef(0);
  const copy = SITE_COPY.catalog;

  const variants = product.variants;
  const totalImages = variants.length;

  // Fast automatic image cycling across product photos (staggered per card)
  useEffect(() => {
    if (totalImages <= 1) return;
    const intervalMs = 1550 + index * 120;
    const id = window.setInterval(() => {
      if (Date.now() < pauseUntilRef.current) return;
      setActiveIdx((prev) => (prev + 1) % totalImages);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [totalImages, index]);

  const currentVariant = variants[activeIdx] ?? variants[0];
  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  const handleSelectVariant = (vIdx: number) => {
    pauseUntilRef.current = Date.now() + 4500;
    setActiveIdx(vIdx);
  };

  return (
    <article
      className={`product-card ${product.featured ? 'product-card--featured' : ''} ${
        product.mostChosen ? 'product-card--chosen' : ''
      } ${bounceClass}`}
      data-reveal="bounce-card"
      {...bounceProps}
      onMouseEnter={() => {
        if (totalImages > 1) {
          pauseUntilRef.current = Date.now() + 2500;
          setActiveIdx((prev) => (prev + 1) % totalImages);
        }
      }}
    >
      <div className="product-card__media">
        {variants.map((v, vIdx) => (
          <img
            key={v.id}
            src={v.image}
            alt={vIdx === activeIdx ? product.name[lang] : ''}
            aria-hidden={vIdx !== activeIdx}
            className={`product-card__img ${vIdx === activeIdx ? 'is-visible' : ''}`}
            loading={index < 2 && vIdx === 0 ? 'eager' : 'lazy'}
          />
        ))}

        {/* Asymmetric editorial micro-pills inside image */}
        <div className="product-card__pills">
          <span className="pill-badge pill-badge--dark">
            <BidiText text={product.badge[lang]} />
          </span>

          {product.tag && (
            <span
              className={`pill-badge ${
                product.mostChosen ? 'pill-badge--magenta' : 'pill-badge--mist'
              }`}
            >
              <BidiText text={product.tag[lang]} />
            </span>
          )}
        </div>

        {/* Bottom-start editorial index inside photo */}
        <span className="product-card__img-index" dir="ltr" aria-hidden="true">
          /{product.code}
        </span>

        {/* Big Borderless Price Rectangle inside image */}
        <div
          className={`price-slab ${product.featured ? 'price-slab--anchor' : ''}`}
          onClick={() => onOrderProduct(product.id, currentVariant?.label[lang])}
        >
          <span className="price-slab__num" dir="ltr">
            {product.priceDt}
          </span>
          <span className="price-slab__meta">
            <span className="price-slab__cur">{copy.currency[lang]}</span>
            {product.freeDelivery && (
              <span className="price-slab__ship">
                <BidiText text={copy.freeShipTag[lang]} />
              </span>
            )}
          </span>
        </div>
      </div>

      {/* Fast variant selector strip */}
      <div className="product-card__variants">
        {variants.map((v, vIdx) => (
          <button
            key={v.id}
            type="button"
            className={`variant-pill ${vIdx === activeIdx ? 'is-active' : ''}`}
            onClick={(e) => {
              e.stopPropagation();
              handleSelectVariant(vIdx);
            }}
          >
            <BidiText text={v.label[lang]} />
          </button>
        ))}
      </div>

      <div className="product-card__body">
        <div className="product-card__head">
          <h3 className="product-card__title">
            <BidiText text={product.name[lang]} />
          </h3>
        </div>

        <p className="product-card__desc">
          <BidiText text={product.shortDesc[lang]} />
        </p>

        {product.bullets[lang].length > 0 && (
          <ul className="product-card__specs">
            {product.bullets[lang].map((line) => (
              <li key={line} className="product-card__spec">
                <Check size={13} className="product-card__check" />
                <span>
                  <BidiText text={line} />
                </span>
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          className="product-card__cta"
          onClick={() => onOrderProduct(product.id, currentVariant?.label[lang])}
        >
          <span>
            <BidiText text={product.cta[lang]} />
          </span>
          <ArrowIcon size={17} />
        </button>
      </div>
    </article>
  );
}

export function ProductsCatalog({ onOrderProduct }: ProductsCatalogProps) {
  const { lang, dir } = useLanguage();
  const copy = SITE_COPY.catalog;
  const bundle = copy.bundle;
  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="products" className="catalog-section" aria-label={copy.label[lang]}>
      <div className="section-top">
        <span className="meta-index" dir="ltr">
          {copy.indicator}
        </span>
        <h2 className="meta-label">
          <BidiText text={copy.label[lang]} />
        </h2>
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

      {/* DUO BUNDLE STRIP (69 DT instead of 78 DT + FREE DELIVERY) */}
      <div className="bundle-strip" data-reveal="bounce-card">
        <div className="bundle-strip__left">
          <div className="bundle-strip__badges">
            <span className="pill-badge pill-badge--magenta">{bundle.badge[lang]}</span>
            <span className="pill-badge pill-badge--mist">
              <BidiText text={bundle.savings[lang]} />
            </span>
          </div>
          <h4 className="bundle-strip__title">
            <BidiText text={bundle.title[lang]} />
          </h4>
          <p className="bundle-strip__note">
            <BidiText text={bundle.note[lang]} />
          </p>
        </div>

        <div className="bundle-strip__right">
          <div className="bundle-strip__prices">
            <strong className="bundle-strip__new">
              <BidiText text={bundle.newPrice[lang]} />
            </strong>
            <span className="bundle-strip__old">
              <BidiText text={bundle.oldPrice[lang]} />
            </span>
          </div>

          <button
            type="button"
            className="bundle-strip__cta"
            onClick={() => onOrderProduct('duo-bundle', 'Google + Social')}
          >
            <span>
              <BidiText text={bundle.cta[lang]} />
            </span>
            <ArrowIcon size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
