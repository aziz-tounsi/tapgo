import { useEffect, useState } from 'react';
import { Phone, MessageSquare, Instagram, X, Copy, Check } from 'lucide-react';
import { TAPGO_CONTACT } from '../data/tapgoContent';

interface ProjectBriefDrawerProps {
  open: boolean;
  initialScope: string;
  onClose: () => void;
}

const QUICK_SCOPES = [
  'NFC SMART CARDS',
  'BRAND & DESIGN',
  'WEBSITE / PLATFORM',
  'CONTENT & MOTION',
  'CUSTOM — LET ME EXPLAIN',
];

/**
 * Direct zero-fluff B2B Project Brief Drawer dispatching straight to WhatsApp (+216 55 843 441), Phone, or IG.
 */
export function ProjectBriefDrawer({ open, initialScope, onClose }: ProjectBriefDrawerProps) {
  const [selectedScope, setSelectedScope] = useState(initialScope || QUICK_SCOPES[0]);
  const [businessName, setBusinessName] = useState('');
  const [needText, setNeedText] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialScope) setSelectedScope(initialScope);
  }, [initialScope]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const builtMessage = [
    `TAPGO B2B BRIEF`,
    `Business: ${businessName.trim() || 'Not specified yet'}`,
    `Target: ${selectedScope}`,
    `Need: ${needText.trim() || 'Ready to discuss scope & timeline.'}`,
  ].join('\n');

  const whatsappUrl = `${TAPGO_CONTACT.whatsappHref}?text=${encodeURIComponent(builtMessage)}`;

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(TAPGO_CONTACT.phoneRaw);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <div className="drawer-backdrop" role="dialog" aria-modal="true" aria-label="Start a project with TapGo">
      <div className="brief-drawer">
        <div className="brief-drawer__head">
          <div>
            <span className="meta-index">SOUSSE, TN // DIRECT DISPATCH</span>
            <h3 className="brief-drawer__title">WHAT ARE WE BUILDING?</h3>
          </div>
          <button type="button" className="brief-drawer__close" onClick={onClose} aria-label="Close brief">
            <X size={20} />
          </button>
        </div>

        <p className="brief-drawer__sub">
          No forms that go into a black hole. Pick a weapon or describe anything you need — hit WhatsApp or call{' '}
          <strong>{TAPGO_CONTACT.phoneDisplay}</strong> directly.
        </p>

        <div className="brief-drawer__field">
          <span className="brief-drawer__label">01 / STARTING POINT</span>
          <div className="brief-drawer__chips">
            {QUICK_SCOPES.map((scope) => (
              <button
                key={scope}
                type="button"
                className={`brief-chip ${selectedScope === scope ? 'is-active' : ''}`}
                onClick={() => setSelectedScope(scope)}
              >
                {scope}
              </button>
            ))}
          </div>
        </div>

        <label className="brief-drawer__field">
          <span className="brief-drawer__label">02 / YOUR BUSINESS NAME</span>
          <input
            type="text"
            className="brief-input"
            placeholder="Company, brand, or project name"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
          />
        </label>

        <label className="brief-drawer__field">
          <span className="brief-drawer__label">03 / DESCRIBE THE TARGET (ANY NICHE, ANY SCALE)</span>
          <textarea
            rows={4}
            className="brief-input brief-input--textarea"
            placeholder="NFC cards for our team, full brand overhaul, custom booking portal, automated system — tell us what you want."
            value={needText}
            onChange={(e) => setNeedText(e.target.value)}
          />
        </label>

        <div className="brief-drawer__actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="brief-btn brief-btn--primary"
          >
            <MessageSquare size={17} /> SEND ON WHATSAPP ({TAPGO_CONTACT.phoneDisplay})
          </a>

          <div className="brief-drawer__secondary">
            <a href={TAPGO_CONTACT.telHref} className="brief-btn brief-btn--ghost">
              <Phone size={16} /> CALL {TAPGO_CONTACT.phoneRaw}
            </a>
            <button type="button" className="brief-btn brief-btn--ghost" onClick={handleCopyNumber}>
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? 'COPIED 55843441' : 'COPY NUMBER'}
            </button>
            <a
              href={TAPGO_CONTACT.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="brief-btn brief-btn--ghost"
            >
              <Instagram size={16} /> {TAPGO_CONTACT.instagramHandle}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
