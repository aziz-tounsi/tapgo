import { useEffect, useState } from 'react';

interface PreloaderProps {
  onRevealStart?: () => void;
  onDone: () => void;
}

/**
 * Full-screen tabular counter curtain (0 -> 100) before revealing the Hero.
 */
export function Preloader({ onRevealStart, onDone }: PreloaderProps) {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let frameId = 0;
    const start = performance.now();
    const duration = 900;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Fast aggressive ease-out curve
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(eased * 100);
      setCount(next);

      if (t < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          onRevealStart?.();
          setTimeout(onDone, 520);
        }, 120);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [onDone, onRevealStart]);

  return (
    <div className={`preloader ${exiting ? 'is-exiting' : ''}`} aria-hidden="true">
      <div className="preloader__bar">
        <div className="preloader__fill" style={{ transform: `scaleX(${count / 100})` }} />
      </div>
      <div className="preloader__center">
        <span className="preloader__tag">TAPGO // SOUSSE</span>
        <span className="preloader__count">{String(count).padStart(3, '0')}</span>
        <span className="preloader__sub">LOADING WEAPONS</span>
      </div>
    </div>
  );
}
