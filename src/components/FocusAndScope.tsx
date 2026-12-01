import { FOCUS_COPY } from '../data/tapgoContent';

/**
 * /03 Golden-Ratio Sticky Editorial & Deployment Matrix.
 * Left 38.2% carries sticky section index & label; Right 61.8% delivers punchy B2B positioning.
 */
export function FocusAndScope() {
  return (
    <section className="focus">
      <div className="focus__block">
        <div className="focus__left">
          <span className="meta-index">{FOCUS_COPY.indicator}</span>
          <h2 className="meta-label">{FOCUS_COPY.label}</h2>
        </div>
        <div className="focus__right">
          {FOCUS_COPY.paragraphs.map((text, idx) => (
            <p key={idx} className="focus__para" data-reveal="split">
              {text}
            </p>
          ))}
        </div>
      </div>

      <div className="focus__matrix">
        <div className="focus__matrix-left">
          <h3 className="meta-label">{FOCUS_COPY.matrixLabel}</h3>
        </div>
        <ul className="focus__matrix-list">
          {FOCUS_COPY.matrixRows.map((row) => (
            <li key={row.item} className="focus__matrix-row" data-reveal="split">
              <span className="focus__matrix-item">{row.item}</span>
              <span className="focus__matrix-spec">{row.spec}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
