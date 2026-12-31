import { useEffect, useRef } from 'react';

/**
 * Procedural Halftone Wave & Electromagnetic Pulse Canvas.
 * Uses normalized aspect-independent coordinates so mobile portrait matches desktop composition identically.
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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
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

      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // Tighter step on mobile for identical retina crispness to desktop
      const isMobile = width < 768;
      const step = isMobile ? 8 : 11;
      const cols = Math.ceil(width / step);
      const rows = Math.ceil(height / step);

      const px = pointer.x * width;
      const py = pointer.y * height;
      const baseScale = Math.max(320, Math.min(width, height));

      for (let r = 0; r < rows; r++) {
        const y = r * step + step * 0.5;
        const ny = y / Math.max(1, height);

        for (let c = 0; c < cols; c++) {
          const x = c * step + step * 0.5;
          const nx = x / Math.max(1, width);

          // Normalized diagonal ribbon matching desktop composition on any aspect ratio
          const targetNy = 0.86 - nx * 0.72 + Math.sin(nx * 4.4 + t) * 0.14;
          const diagDist = Math.abs(ny - targetNy);
          const waveBand = Math.exp(-(diagDist * diagDist) / 0.068);

          // Normalized pulse wave
          const pulse =
            Math.sin(nx * 16.5 - t * 1.9 + Math.cos(ny * 9.5 + t) * 1.4) * 0.5 + 0.5;

          // Pointer NFC ripple distortion
          const dx = x - px;
          const dy = y - py;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const rippleRadius = baseScale * 0.42 + pointer.energy * (baseScale * 0.22);
          const ripple = Math.max(0, 1 - dist / rippleRadius);
          const ring = Math.sin(dist * 0.045 - t * 5.2) * 0.5 + 0.5;

          // Deterministic subtle film grain jitter
          const noise = ((Math.sin(c * 12.9898 + r * 78.233) * 43758.5453) % 1 + 1) % 1;

          const intensity = waveBand * (0.4 + pulse * 0.52) + ripple * ring * 0.45;
          if (intensity < 0.09) continue;

          const dotScale = isMobile ? 0.74 : 1;
          const size = Math.min(
            step * 0.7,
            (0.85 + intensity * 3.5) * dotScale * (0.75 + noise * 0.5)
          );

          const isMagenta =
            (ripple > 0.25 && ring > 0.55) || (waveBand > 0.7 && pulse > 0.76 && noise > 0.44);

          if (isMagenta) {
            const alpha = Math.min(0.9, intensity * 0.92);
            ctx.fillStyle = `rgba(237, 1, 140, ${alpha.toFixed(2)})`;
          } else {
            const alpha = Math.min(0.7, intensity * 0.65);
            ctx.fillStyle = `rgba(230, 238, 229, ${alpha.toFixed(2)})`;
          }

          ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);
        }
      }

      // Aspect-balanced vignette so mobile edges match desktop glow depth
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxDim = Math.max(width, height);
      const grad = ctx.createRadialGradient(
        cx,
        cy,
        maxDim * 0.14,
        cx,
        cy,
        maxDim * 0.72
      );
      grad.addColorStop(0, 'rgba(5, 5, 5, 0)');
      grad.addColorStop(1, 'rgba(5, 5, 5, 0.86)');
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
