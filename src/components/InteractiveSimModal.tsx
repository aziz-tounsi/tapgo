import { useEffect, useState } from 'react';
import { Wifi, X, ArrowUpRight, Zap } from 'lucide-react';
import { NFC_SIM_MODES, TAPGO_CONTACT } from '../data/tapgoContent';
import { ScotchLink } from './ScotchLink';

interface InteractiveSimModalProps {
  open: boolean;
  onClose: () => void;
  onOpenBrief: (preset: string) => void;
}

/**
 * Interactive TapGo NFC + Digital Execution Simulator modal (replaces static video dialog).
 * Demonstrates how physical hardware triggers any custom digital B2B experience in 0.3s.
 */
export function InteractiveSimModal({ open, onClose, onOpenBrief }: InteractiveSimModalProps) {
  const [modeIdx, setModeIdx] = useState(0);
  const [tapped, setTapped] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const mode = NFC_SIM_MODES[modeIdx];

  const handleTap = () => {
    setTapped(false);
    requestAnimationFrame(() => setTapped(true));
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="TapGo Live NFC Simulator">
      <div className="sim-modal">
        <header className="sim-modal__head">
          <div>
            <span className="meta-index">LIVE DEMO // 0.3s HANDSHAKE</span>
            <h3 className="sim-modal__title">TEST THE TAP</h3>
          </div>
          <button type="button" className="sim-modal__close" onClick={onClose} aria-label="Close demo">
            <X size={20} />
          </button>
        </header>

        <div className="sim-modal__modes" role="tablist">
          {NFC_SIM_MODES.map((m, idx) => (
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
              <span>{m.label}</span>
              <small>{m.industryHint}</small>
            </button>
          ))}
        </div>

        <div className="sim-modal__grid">
          {/* Physical Card Tap Zone */}
          <button type="button" className={`sim-card ${tapped ? 'is-tapped' : ''}`} onClick={handleTap}>
            <div className="sim-card__pulse" aria-hidden="true" />
            <div className="sim-card__top">
              <img src="/assets/logo-wordmark-pink.png" alt="TapGo" className="sim-card__logo" />
              <Wifi size={22} className="sim-card__wifi" />
            </div>
            <div className="sim-card__bottom">
              <span className="sim-card__hint">
                <Zap size={14} /> CLICK CARD TO SIMULATE NFC TAP
              </span>
              <span className="sim-card__chip">SOUSSE // +216 {TAPGO_CONTACT.phoneDisplay}</span>
            </div>
          </button>

          {/* Instant Digital Payload */}
          <div className="sim-output">
            <div className="sim-output__top">
              <span className="sim-output__badge">{mode.metric}</span>
              <span className="sim-output__action">{mode.actionLabel}</span>
            </div>
            <h4 className="sim-output__headline">{mode.headline}</h4>
            <ul className="sim-output__list">
              {mode.payload.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <div className="sim-output__footer">
              <ScotchLink
                as="button"
                accent
                onClick={() => {
                  onClose();
                  onOpenBrief(mode.label);
                }}
              >
                DEPLOY THIS FOR MY BUSINESS <ArrowUpRight size={16} />
              </ScotchLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
