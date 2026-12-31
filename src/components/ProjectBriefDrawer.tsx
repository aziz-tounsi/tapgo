import { useEffect, useState } from 'react';
import { Phone, MessageSquare, Instagram, X, Copy, Check, Minus, Plus, Truck } from 'lucide-react';
import {
  A5_COMBO_PRESETS,
  DELIVERY_FEE_DT,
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
  const [selectedProdId, setSelectedProdId] = useState<string>(initialProductId || 'google-stand');
  const [qty, setQty] = useState(1);
  const [variantNote, setVariantNote] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('');
  const [needText, setNeedText] = useState('');
  const [copied, setCopied] = useState(false);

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
  const total = subtotal + DELIVERY_FEE_DT;

  const styleOptions =
    selectedProdId === 'keychain'
      ? KEYCHAIN_STYLES[lang]
      : selectedProdId === 'social-stand'
      ? SOCIAL_STAND_PLATFORMS[lang]
      : selectedProdId === 'a5-double'
      ? A5_COMBO_PRESETS[lang]
      : [];

  const buildWhatsappMessage = () => {
    if (lang === 'ar') {
      return [
        `سلام TapGo 👋 نحب نعدّي طلبية:`,
        `المنتج: ${selectedOption.label.ar}`,
        isHardware ? `الكمية: ${qty}` : null,
        variantNote ? `الموديل: ${variantNote}` : null,
        `المحل: ${businessName.trim() || 'غير محدد'}`,
        `الولاية: ${city.trim() || 'غير محددة'}`,
        isHardware
          ? `الحساب: ${subtotal} د.ت + ${DELIVERY_FEE_DT} د.ت توصيل = ${total} د.ت`
          : null,
        `ملاحظات: ${needText.trim() || 'نتواصل على واتساب'}`,
      ]
        .filter(Boolean)
        .join('\n');
    }
    if (lang === 'fr') {
      return [
        `Bonjour TapGo 👋 Nouvelle commande :`,
        `Produit : ${selectedOption.label.fr}`,
        isHardware ? `Quantité : ${qty}` : null,
        variantNote ? `Modèle : ${variantNote}` : null,
        `Commerce : ${businessName.trim() || 'Non précisé'}`,
        `Ville : ${city.trim() || 'Non précisée'}`,
        isHardware
          ? `Total : ${subtotal} DT + ${DELIVERY_FEE_DT} DT livraison = ${total} DT`
          : null,
        `Notes : ${needText.trim() || 'Prêt à finaliser'}`,
      ]
        .filter(Boolean)
        .join('\n');
    }
    return [
      `Hello TapGo 👋 New Order:`,
      `Product: ${selectedOption.label.en}`,
      isHardware ? `Quantity: ${qty}` : null,
      variantNote ? `Style: ${variantNote}` : null,
      `Business: ${businessName.trim() || 'Not specified'}`,
      `City: ${city.trim() || 'Not specified'}`,
      isHardware
        ? `Total: ${subtotal} DT + ${DELIVERY_FEE_DT} DT delivery = ${total} DT`
        : null,
      `Notes: ${needText.trim() || 'Ready to finalize'}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const whatsappUrl = `${TAPGO_CONTACT.whatsappHref}?text=${encodeURIComponent(buildWhatsappMessage())}`;

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(TAPGO_CONTACT.phoneRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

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
          <div>
            <span className="meta-index">
              <BidiText text={copy.kicker[lang]} />
            </span>
            <h3 className="brief-drawer__title">
              <BidiText text={copy.title[lang]} />
            </h3>
          </div>
          <button
            type="button"
            className="brief-drawer__close"
            onClick={onClose}
            aria-label={SITE_COPY.work.closeModal[lang]}
          >
            <X size={20} />
          </button>
        </div>

        <p className="brief-drawer__sub">
          <BidiText text={copy.sub[lang]} />{' '}
          <strong dir="ltr">{TAPGO_CONTACT.phoneDisplay}</strong>
        </p>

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

        {isHardware && (
          <div className="brief-drawer__row-split">
            <div className="brief-drawer__field">
              <span className="brief-drawer__label">
                <BidiText text={copy.qtyLabel[lang]} />
              </span>
              <div className="qty-stepper" dir="ltr">
                <button
                  type="button"
                  className="qty-stepper__btn"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                >
                  <Minus size={14} />
                </button>
                <span className="qty-stepper__val">{qty}</span>
                <button
                  type="button"
                  className="qty-stepper__btn"
                  onClick={() => setQty((q) => Math.min(50, q + 1))}
                  aria-label="Increase quantity"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {styleOptions.length > 0 && (
              <div className="brief-drawer__field">
                <span className="brief-drawer__label">
                  <BidiText text={copy.variantLabel[lang]} />
                </span>
                <div className="brief-drawer__chips">
                  {styleOptions.map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`brief-chip brief-chip--sm ${variantNote === st ? 'is-active' : ''}`}
                      onClick={() => setVariantNote(st)}
                    >
                      <BidiText text={st} />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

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
            <BidiText text={copy.cityLabel[lang]} />
          </span>
          <input
            type="text"
            className="brief-input"
            placeholder={copy.cityPlaceholder[lang]}
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
        </label>

        <label className="brief-drawer__field">
          <span className="brief-drawer__label">
            <BidiText text={copy.step4[lang]} />
          </span>
          <textarea
            rows={2}
            className="brief-input brief-input--textarea"
            placeholder={copy.notesPlaceholder[lang]}
            value={needText}
            onChange={(e) => setNeedText(e.target.value)}
          />
        </label>

        {isHardware && (
          <div className="order-summary">
            <div className="order-summary__line">
              <span>
                <BidiText text={copy.summaryProduct[lang]} /> (<span dir="ltr">×{qty}</span>)
              </span>
              <span dir="ltr">
                {subtotal} {currency}
              </span>
            </div>
            <div className="order-summary__line">
              <span className="order-summary__deliv">
                <Truck size={13} /> <BidiText text={copy.summaryDelivery[lang]} />
              </span>
              <span dir="ltr">
                {DELIVERY_FEE_DT} {currency}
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
              <BidiText text={copy.whatsappCta[lang]} /> (<span dir="ltr">{TAPGO_CONTACT.phoneDisplay}</span>)
            </span>
          </a>

          <div className="brief-drawer__secondary">
            <a href={TAPGO_CONTACT.telHref} className="brief-btn brief-btn--ghost">
              <Phone size={15} /> <BidiText text={copy.callBtn[lang]} />
            </a>
            <button type="button" className="brief-btn brief-btn--ghost" onClick={handleCopyNumber}>
              {copied ? <Check size={15} /> : <Copy size={15} />}
              <BidiText text={copied ? copy.copiedBtn[lang] : copy.copyBtn[lang]} />
            </button>
            <a
              href={TAPGO_CONTACT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="brief-btn brief-btn--ghost"
              dir="ltr"
            >
              <Instagram size={15} /> {TAPGO_CONTACT.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
