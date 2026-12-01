import { useEffect, useRef } from 'react';

/**
 * Procedural Halftone Wave & Electromagnetic Pulse Canvas inspired by Propagande Studio's hero texture.
 * Uses strictly #050505 void, #e6eee5 mist particles, and #ed018c interference highlights.
 */
export function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, energy: 0 };

    const handleResize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const handleMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointer.ty = (e.clientY - rect.top) / Math.max(1, rect.height);
      pointer.energy = 1;
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    window.addEventListener('pointermove', handleMove, { passive: true });

    const startTime = performance.now();

    const render = (now: number) => {
      const t = (now - startTime) * 0.00075;
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;
      pointer.energy *= 0.96;

      // Base obsidian void
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // Diagonal halftone dither density wave
      const step = width < 768 ? 10 : 11;
      const cols = Math.ceil(width / step);
      const rows = Math.ceil(height / step);

      const px = pointer.x * width;
      const py = pointer.y * height;
      const diagSlope = height / Math.max(1, width);

      for (let r = 0; r < rows; r++) {
        const y = r * step + step * 0.5;
        for (let c = 0; c < cols; c++) {
          const x = c * step + step * 0.5;

          // Sweeping diagonal interference ribbon (matching Propagande's iconic slanted beam)
          const diagDist = Math.abs(y - (height - x * diagSlope * 0.85 + Math.sin(x * 0.003 + t) * height * 0.18));
          const waveBand = Math.exp(-(diagDist * diagDist) / (height * height * 0.065));

          // Secondary vertical pulse wave
          const pulse =
            Math.sin(c * 0.14 - t * 1.9 + Math.cos(r * 0.11 + t) * 1.4) * 0.5 + 0.5;

          // Pointer NFC ripple distortion
          const dx = x - px;
          const dy = y - py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const rippleRadius = 240 + pointer.energy * 120;
          const ripple = Math.max(0, 1 - dist / rippleRadius);
          const ring = Math.sin(dist * 0.045 - t * 5.2) * 0.5 + 0.5;

          // Pseudo-random film grain jitter
          const noise = ((Math.sin(c * 12.9898 + r * 78.233) * 43758.5453) % 1 + 1) % 1;

          const intensity = waveBand * (0.38 + pulse * 0.52) + ripple * ring * 0.45;
          if (intensity < 0.09) continue;

          const size = Math.min(step * 0.72, (0.9 + intensity * 3.8) * (0.75 + noise * 0.5));

          // Blend between #e6eee5 mist and sharp #ed018c magenta at interference ridges
          const isMagenta =
            (ripple > 0.25 && ring > 0.55) || (waveBand > 0.72 && pulse > 0.78 && noise > 0.45);

          if (isMagenta) {
            const alpha = Math.min(0.88, intensity * 0.92);
            ctx.fillStyle = `rgba(237, 1, 140, ${alpha.toFixed(2)})`;
          } else {
            const alpha = Math.min(0.68, intensity * 0.64);
            ctx.fillStyle = `rgba(230, 238, 229, ${alpha.toFixed(2)})`;
          }

          ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);
        }
      }

      // Subtle vignette framing around edges
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.2,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      grad.addColorStop(0, 'rgba(5, 5, 5, 0)');
      grad.addColorStop(1, 'rgba(5, 5, 5, 0.88)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handleMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />;
}
