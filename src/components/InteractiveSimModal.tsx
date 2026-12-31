import { useEffect, useState } from 'react';
import { Wifi, X, ArrowUpRight, ArrowUpLeft, Zap } from 'lucide-react';
import { SITE_COPY, TAPGO_CONTACT } from '../data/tapgoContent';
import { useLanguage } from '../i18n/LanguageContext';
import { ScotchLink } from './ScotchLink';
import { BidiText } from './BidiText';

interface InteractiveSimModalProps {
  open: boolean;
  onClose: () => void;
  onOpenBrief: (productId?: string, preset?: string) => void;
}

export function InteractiveSimModal({ open, onClose, onOpenBrief }: InteractiveSimModalProps) {
  const { lang, dir } = useLanguage();
  const [modeIdx, setModeIdx] = useState(0);
  const [tapped, setTapped] = useState(false);

  const copy = SITE_COPY.sim;
  const modes = copy.modes;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const mode = modes[modeIdx];
  const ArrowIcon = dir === 'rtl' ? ArrowUpLeft : ArrowUpRight;

  const handleTap = () => {
    setTapped(false);
    requestAnimationFrame(() => setTapped(true));
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={copy.title[lang]}
      onClick={onClose}
    >
      <div
        className="sim-modal"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        onWheel={(e) => e.stopPropagation()}
        onTouchMove={(e) => e.stopPropagation()}
      >
        <header className="sim-modal__head">
          <div>
            <span className="meta-index">
              <BidiText text={copy.badge[lang]} />
            </span>
            <h3 className="sim-modal__title">
              <BidiText text={copy.title[lang]} />
            </h3>
          </div>
          <button
            type="button"
            className="sim-modal__close"
            onClick={onClose}
            aria-label={SITE_COPY.work.closeModal[lang]}
          >
            <X size={20} />
          </button>
        </header>

        <div className="sim-modal__modes" role="tablist">
          {modes.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={idx === modeIdx}
              className={`sim-modal__mode-btn ${idx === modeIdx ? 'is-active' : ''}`}
              onClick={() => {
                setModeIdx(idx);
                handleTap();
              }}
            >
              <span>
                <BidiText text={m.label[lang]} />
              </span>
              <small>
                <BidiText text={m.industryHint[lang]} />
              </small>
            </button>
          ))}
        </div>

        <div className="sim-modal__grid">
          <button
            type="button"
            className={`sim-card ${tapped ? 'is-tapped' : ''}`}
            onClick={handleTap}
          >
            <div className="sim-card__pulse" aria-hidden="true" />
            <div className="sim-card__top">
              <img src="/assets/logo-wordmark-pink.png" alt="TapGo" className="sim-card__logo" />
              <Wifi size={22} className="sim-card__wifi" />
            </div>
            <div className="sim-card__bottom">
              <span className="sim-card__hint">
                <Zap size={14} /> <BidiText text={copy.tapPrompt[lang]} />
              </span>
              <span className="sim-card__chip" dir="ltr">
                SOUSSE // {TAPGO_CONTACT.phoneIntl}
              </span>
            </div>
          </button>

          <div className="sim-output">
            <div className="sim-output__top">
              <span className="sim-output__badge">
                <BidiText text={mode.metric[lang]} />
              </span>
              <span className="sim-output__action">
                <BidiText text={mode.actionLabel[lang]} />
              </span>
            </div>
            <h4 className="sim-output__headline">
              <BidiText text={mode.headline[lang]} />
            </h4>
            <ul className="sim-output__list">
              {mode.payload[lang].map((line) => (
                <li key={line}>
                  <BidiText text={line} />
                </li>
              ))}
            </ul>
            <div className="sim-output__footer">
              <ScotchLink
                as="button"
                accent
                onClick={() => {
                  const targetProd =
                    mode.id === 'keychain'
                      ? 'keychain'
                      : mode.id === 'social'
                      ? 'social-stand'
                      : 'google-stand';
                  onClose();
                  onOpenBrief(targetProd, mode.label[lang]);
                }}
              >
                <BidiText text={copy.deployBtn[lang]} /> <ArrowIcon size={16} />
              </ScotchLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
