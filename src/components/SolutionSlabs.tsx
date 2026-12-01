import { useState } from 'react';
import { SOLUTION_SLABS, type SolutionSlab } from '../data/tapgoContent';
import { AmbientSlabCanvas } from './AmbientSlabCanvas';
import { ScotchLink } from './ScotchLink';

interface SolutionSlabsProps {
  onOpenBrief: (preset?: string) => void;
}

function SlabRow({
  slab,
  onSelect,
}: {
  slab: SolutionSlab;
  onSelect: (preset: string) => void;
}) {
  const [hoveredChip, setHoveredChip] = useState<number | null>(null);

  return (
    <article className="slab">
      <div className="slab__media" aria-hidden="true">
        {/* Top half */}
        <div className="slab__media-half slab__media-half--top">
          {slab.image ? (
            <img src={slab.image} alt="" className="slab__img" loading="lazy" />
          ) : (
            <AmbientSlabCanvas mode={slab.canvasMode ?? 'motion'} className="slab__canvas" />
          )}
        </div>
        {/* Bottom half with subtle horizontal displacement echoing Propagande Studio's split-slit */}
        <div className="slab__media-half slab__media-half--bottom">
          {slab.image ? (
            <img src={slab.image} alt="" className="slab__img" loading="lazy" />
          ) : (
            <AmbientSlabCanvas mode={slab.canvasMode ?? 'motion'} className="slab__canvas" />
          )}
        </div>
        <div className="slab__vignette" />
      </div>

      <div className="slab__content">
        <div className="slab__header">
          <h3 className="slab__title" data-reveal="slab-title">
            {slab.title}
          </h3>
          <p className="slab__tagline">{slab.accentTag}</p>
        </div>

        {/* Center strip of floating 4:3 asset badges (homage to Propagande's assets-list strip) */}
        <div
          className={`slab__chips ${hoveredChip !== null ? 'has-hover' : ''}`}
          role="list"
          aria-label={`${slab.category} components`}
        >
          {slab.chips.map((chip, idx) => (
            <button
              key={chip.label}
              type="button"
              className={`slab__chip ${hoveredChip === idx ? 'is-active' : ''}`}
              onMouseEnter={() => setHoveredChip(idx)}
              onMouseLeave={() => setHoveredChip(null)}
              onClick={() => onSelect(`${slab.category} — ${chip.label}`)}
            >
              <span className="slab__chip-tag">{chip.tag}</span>
              <span className="slab__chip-label">{chip.label}</span>
            </button>
          ))}
        </div>

        <footer className="slab__infos">
          <div className="slab__info">
            <span className="slab__info-label">DISCIPLINE</span>
            <span className="slab__info-val">{slab.category}</span>
          </div>
          <div className="slab__info">
            <span className="slab__info-label">EXECUTION</span>
            <span className="slab__info-val">{slab.format}</span>
          </div>
          <div className="slab__info">
            <span className="slab__info-label">TARGET</span>
            <span className="slab__info-val">{slab.scope}</span>
          </div>
          <div className="slab__action">
            <ScotchLink as="button" accent onClick={() => onSelect(slab.category)}>
              BUILD THIS
            </ScotchLink>
          </div>
        </footer>
      </div>
    </article>
  );
}

/**
 * Full-bleed 100svh vertical showcase slabs spanning hardware, design, web, motion, and limitless custom builds.
 */
export function SolutionSlabs({ onOpenBrief }: SolutionSlabsProps) {
  return (
    <section id="work" className="slabs" aria-label="TapGo B2B Capabilities">
      {SOLUTION_SLABS.map((slab) => (
        <SlabRow key={slab.id} slab={slab} onSelect={onOpenBrief} />
      ))}
    </section>
  );
}
