import { useEffect, useState } from 'react';
import { Phone, MessageSquare, X, Minus, Plus } from 'lucide-react';
import {
  DELIVERY_FEE_DT,
  FREE_DELIVERY_THRESHOLD_DT,
  KEYCHAIN_STYLES,
  ORDER_OPTIONS,
  SITE_COPY,
  SOCIAL_STAND_PLATFORMS,
  TAPGO_CONTACT,
} from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { BidiText } from './BidiText';

interface ProjectBriefDrawerProps {
  open: boolean;
  initialProductId: string;
  initialPreset: string;
  onClose: () => void;
}

export function ProjectBriefDrawer({
  open,
  initialProductId,
  initialPreset,
  onClose,
}: ProjectBriefDrawerProps) {
  const { lang } = useLanguage();
  const [selectedProdId, setSelectedProdId] = useState<string>(initialProductId || 'a5-double');
  const [qty, setQty] = useState(1);
  const [variantNote, setVariantNote] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('');
  const [linkText, setLinkText] = useState('');

  const copy = SITE_COPY.drawer;
  const currency = SITE_COPY.catalog.currency[lang];

  useEffect(() => {
    if (initialProductId) setSelectedProdId(initialProductId);
    if (initialPreset) setVariantNote(initialPreset);
  }, [initialProductId, initialPreset]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const selectedOption =
    ORDER_OPTIONS.find((o) => o.id === selectedProdId) ?? ORDER_OPTIONS[0];
  const isHardware = selectedOption.priceDt > 0;
  const subtotal = selectedOption.priceDt * qty;
  const freeDelivery = isHardware && subtotal >= FREE_DELIVERY_THRESHOLD_DT;
  const deliveryFee = isHardware ? (freeDelivery ? 0 : DELIVERY_FEE_DT) : 0;
  const total = subtotal + deliveryFee;

  const styleOptions =
    selectedProdId === 'keychain'
      ? KEYCHAIN_STYLES[lang]
      : selectedProdId === 'social-stand'
      ? SOCIAL_STAND_PLATFORMS[lang]
      : [];

  const buildWhatsappMessage = () => {
    const delivStr = freeDelivery ? '0 DT (Offerte)' : `${DELIVERY_FEE_DT} DT`;
    if (lang === 'ar') {
      return [
        `طلب جديد TapGo:`,
        `${selectedOption.label.ar} x${qty}${variantNote ? ` (${variantNote})` : ''}`,
        `المحل: ${businessName.trim() || '-'}`,
        `الولاية: ${city.trim() || '-'}`,
        linkText.trim() ? `الرابط: ${linkText.trim()}` : null,
        isHardware ? `المجموع: ${total} د.ت (التوصيل: ${freeDelivery ? 'هدية' : '8 د.ت'})` : null,
      ]
        .filter(Boolean)
        .join('\n');
    }
    return [
      `Nouvelle commande TapGo :`,
      `${selectedOption.label.fr} x${qty}${variantNote ? ` (${variantNote})` : ''}`,
      `Commerce : ${businessName.trim() || '-'}`,
      `Ville : ${city.trim() || '-'}`,
      linkText.trim() ? `Lien : ${linkText.trim()}` : null,
      isHardware ? `Total : ${total} DT (Livraison : ${delivStr})` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const whatsappUrl = `${TAPGO_CONTACT.whatsappHref}?text=${encodeURIComponent(buildWhatsappMessage())}`;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={copy.title[lang]}
      onClick={onClose}
    >
      <div
        className="brief-drawer"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        <div className="brief-drawer__head">
          <h3 className="brief-drawer__title">
            <BidiText text={copy.title[lang]} />
          </h3>
          <button
            type="button"
            className="brief-drawer__close"
            onClick={onClose}
            aria-label={SITE_COPY.work.closeModal[lang]}
          >
            <X size={20} />
          </button>
        </div>

        {/* 01 Product */}
        <div className="brief-drawer__field">
          <span className="brief-drawer__label">
            <BidiText text={copy.step1[lang]} />
          </span>
          <div className="brief-drawer__chips">
            {ORDER_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`brief-chip ${selectedProdId === opt.id ? 'is-active' : ''}`}
                onClick={() => {
                  setSelectedProdId(opt.id);
                  setVariantNote('');
                }}
              >
                <BidiText text={opt.label[lang]} />
              </button>
            ))}
          </div>
        </div>

        {/* Compact Qty + optional Style */}
        {isHardware && (
          <div className="brief-drawer__row-split">
            <div className="qty-stepper" dir="ltr">
              <button
                type="button"
                className="qty-stepper__btn"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease"
              >
                <Minus size={14} />
              </button>
              <span className="qty-stepper__val">{qty}</span>
              <button
                type="button"
                className="qty-stepper__btn"
                onClick={() => setQty((q) => Math.min(50, q + 1))}
                aria-label="Increase"
              >
                <Plus size={14} />
              </button>
            </div>

            {styleOptions.length > 0 && (
              <div className="brief-drawer__chips">
                {styleOptions.map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`brief-chip brief-chip--sm ${variantNote === st ? 'is-active' : ''}`}
                    onClick={() => setVariantNote(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 02 Shop + 03 City side by side */}
        <div className="brief-drawer__two-col">
          <label className="brief-drawer__field">
            <span className="brief-drawer__label">
              <BidiText text={copy.step2[lang]} />
            </span>
            <input
              type="text"
              className="brief-input"
              placeholder={copy.businessPlaceholder[lang]}
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
            />
          </label>

          <label className="brief-drawer__field">
            <span className="brief-drawer__label">
              <BidiText text={copy.step3[lang]} />
            </span>
            <input
              type="text"
              className="brief-input"
              placeholder={copy.cityPlaceholder[lang]}
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </label>
        </div>

        {/* 04 Link */}
        <label className="brief-drawer__field">
          <span className="brief-drawer__label">
            <BidiText text={copy.step4[lang]} />
          </span>
          <input
            type="text"
            className="brief-input"
            placeholder={copy.notesPlaceholder[lang]}
            value={linkText}
            onChange={(e) => setLinkText(e.target.value)}
          />
        </label>

        {/* Compact Summary + Free-from-59 line */}
        {isHardware && (
          <div className="order-summary">
            <p className="order-summary__rule">
              <BidiText text={copy.deliveryLine[lang]} />
            </p>
            <div className="order-summary__line">
              <span>
                <BidiText text={copy.summaryProduct[lang]} />
              </span>
              <span dir="ltr">
                {subtotal} {currency}
              </span>
            </div>
            <div className="order-summary__line">
              <span>
                <BidiText text={copy.summaryDelivery[lang]} />
              </span>
              <span className={freeDelivery ? 'order-summary__free' : ''} dir={freeDelivery ? undefined : 'ltr'}>
                {freeDelivery ? <BidiText text={copy.deliveryFree[lang]} /> : `${DELIVERY_FEE_DT} ${currency}`}
              </span>
            </div>
            <div className="order-summary__total">
              <span>
                <BidiText text={copy.summaryTotal[lang]} />
              </span>
              <strong dir="ltr">
                {total} {currency}
              </strong>
            </div>
          </div>
        )}

        <div className="brief-drawer__actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brief-btn brief-btn--primary"
          >
            <MessageSquare size={17} />
            <span>
              <BidiText text={copy.whatsappCta[lang]} />
            </span>
          </a>

          <a href={TAPGO_CONTACT.telHref} className="brief-btn brief-btn--ghost">
            <Phone size={15} />
            <span>
              <BidiText text={copy.callBtn[lang]} />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
