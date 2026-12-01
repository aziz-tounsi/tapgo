import { useEffect, useRef } from 'react';

interface AmbientSlabCanvasProps {
  mode: 'reel' | 'motion' | 'custom' | 'base';
  className?: string;
}

/**
 * High-contrast dark editorial generative visuals for Showreel preview, Motion slab, Custom slab, and Sousse Base.
 * Strictly uses #050505 darks, #e6eee5 mist light trails, and #ed018c laser accents.
 */
export function AmbientSlabCanvas({ mode, className = '' }: AmbientSlabCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        pointerX = (e.clientX - rect.left) / Math.max(1, rect.width);
        pointerY = (e.clientY - rect.top) / Math.max(1, rect.height);
      }
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointer, { passive: true });

    const start = performance.now();

    const drawReel = (t: number) => {
      ctx.fillStyle = '#070807';
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;

      // Subtle golden-ratio orbital rings
      for (let i = 1; i <= 5; i++) {
        const radius = Math.min(width, height) * (0.12 * Math.pow(1.26, i)) + Math.sin(t * 2 + i) * 6;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(237, 1, 140, 0.25)' : 'rgba(230, 238, 229, 0.12)';
        ctx.lineWidth = i === 3 ? 1.5 : 1;
        ctx.stroke();
      }

      // Rotating tilted matte NFC card silhouette
      ctx.save();
      ctx.translate(cx + (pointerX - 0.5) * 32, cy + (pointerY - 0.5) * 20);
      ctx.rotate(Math.sin(t * 0.8) * 0.08 - 0.14);

      const cardW = Math.min(width * 0.42, 400);
      const cardH = cardW / 1.618; // Exact Golden Ratio card proportion!
      const rx = 14;

      // Glow behind card
      const glow = ctx.createRadialGradient(0, 0, cardW * 0.1, 0, 0, cardW * 0.8);
      glow.addColorStop(0, 'rgba(237, 1, 140, 0.26)');
      glow.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(-cardW, -cardH, cardW * 2, cardH * 2);

      // Matte card surface
      ctx.beginPath();
      ctx.roundRect(-cardW * 0.5, -cardH * 0.5, cardW, cardH, rx);
      ctx.fillStyle = '#0c0d0c';
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(230, 238, 229, 0.45)';
      ctx.stroke();

      // Magenta laser edge highlight
      ctx.beginPath();
      ctx.roundRect(-cardW * 0.5 + 3, -cardH * 0.5 + 3, cardW - 6, cardH - 6, rx - 2);
      ctx.strokeStyle = 'rgba(237, 1, 140, 0.72)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Animated NFC signal arcs inside card
      for (let a = 1; a <= 3; a++) {
        ctx.beginPath();
        const alpha = ((Math.sin(t * 3.5 - a * 0.9) + 1) * 0.5) * 0.85;
        ctx.arc(cardW * 0.34, -cardH * 0.24, a * 9, -Math.PI * 0.38, Math.PI * 0.38);
        ctx.strokeStyle = `rgba(237, 1, 140, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Technical grid crosshair marks
      ctx.fillStyle = 'rgba(230, 238, 229, 0.55)';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText('TAPGO // NFC-CORE', -cardW * 0.42, cardH * 0.36);
      ctx.fillStyle = 'rgba(237, 1, 140, 0.9)';
      ctx.fillText('φ 1.618', cardW * 0.22, cardH * 0.36);

      ctx.restore();
    };

    const drawMotion = (t: number) => {
      ctx.fillStyle = '#060606';
      ctx.fillRect(0, 0, width, height);

      // Sweeping studio light streaks (long-exposure film trail look)
      const count = 24;
      for (let i = 0; i < count; i++) {
        const progress = (i / count) * Math.PI * 2;
        const yBase = height * (0.28 + (i / count) * 0.52);
        const drift = Math.sin(t * 1.4 + progress) * (height * 0.12);

        const grad = ctx.createLinearGradient(0, yBase, width, yBase + drift);
        const isMagenta = i % 3 === 0;
        if (isMagenta) {
          grad.addColorStop(0, 'rgba(237, 1, 140, 0)');
          grad.addColorStop(0.45 + Math.sin(t + i) * 0.15, 'rgba(237, 1, 140, 0.82)');
          grad.addColorStop(1, 'rgba(237, 1, 140, 0)');
        } else {
          grad.addColorStop(0, 'rgba(230, 238, 229, 0)');
          grad.addColorStop(0.5 + Math.cos(t * 0.8 + i) * 0.15, 'rgba(230, 238, 229, 0.28)');
          grad.addColorStop(1, 'rgba(230, 238, 229, 0)');
        }

        ctx.beginPath();
        ctx.moveTo(0, yBase);
        ctx.bezierCurveTo(
          width * 0.35,
          yBase + Math.sin(t * 1.8 + i) * 65,
          width * 0.68,
          yBase - Math.cos(t * 1.5 + i) * 65,
          width,
          yBase + drift
        );
        ctx.strokeStyle = grad;
        ctx.lineWidth = isMagenta ? 2.4 : 1.2;
        ctx.stroke();
      }

      // Dark monolith prism center
      const pW = Math.min(width * 0.24, 240);
      const pH = height * 0.62;
      const px = width * 0.58 - pW * 0.5 + (pointerX - 0.5) * 28;
      const py = height * 0.5 - pH * 0.5;
      const monoGrad = ctx.createLinearGradient(px, py, px + pW, py + pH);
      monoGrad.addColorStop(0, '#141614');
      monoGrad.addColorStop(0.5, '#070807');
      monoGrad.addColorStop(1, '#1a0612');
      ctx.fillStyle = monoGrad;
      ctx.fillRect(px, py, pW, pH);
      ctx.strokeStyle = 'rgba(230, 238, 229, 0.32)';
      ctx.lineWidth = 1;
      ctx.strokeRect(px, py, pW, pH);
    };

    const drawCustom = (t: number) => {
      ctx.fillStyle = '#050505';
      ctx.fillRect(0, 0, width, height);

      // Architectural matrix grid + active magenta pathways
      const cell = width < 768 ? 44 : 64;
      const cols = Math.ceil(width / cell);
      const rows = Math.ceil(height / cell);

      ctx.strokeStyle = 'rgba(230, 238, 229, 0.08)';
      ctx.lineWidth = 1;
      for (let c = 0; c <= cols; c++) {
        ctx.beginPath();
        ctx.moveTo(c * cell, 0);
        ctx.lineTo(c * cell, height);
        ctx.stroke();
      }
      for (let r = 0; r <= rows; r++) {
        ctx.beginPath();
        ctx.moveTo(0, r * cell);
        ctx.lineTo(width, r * cell);
        ctx.stroke();
      }

      // Pulsing interlocking modular blocks
      for (let i = 0; i < 14; i++) {
        const c = Math.floor(((Math.sin(i * 4.7 + 1) + 1) * 0.5) * (cols - 2)) + 1;
        const r = Math.floor(((Math.cos(i * 3.1 + 2) + 1) * 0.5) * (rows - 2)) + 1;
        const pulse = (Math.sin(t * 2.4 + i) + 1) * 0.5;

        const x = c * cell;
        const y = r * cell;
        const w = cell * (i % 3 === 0 ? 2 : 1);
        const h = cell;

        ctx.fillStyle =
          i % 4 === 0
            ? `rgba(237, 1, 140, ${(0.12 + pulse * 0.25).toFixed(2)})`
            : `rgba(230, 238, 229, ${(0.04 + pulse * 0.08).toFixed(2)})`;
        ctx.fillRect(x, y, w, h);

        ctx.strokeStyle = i % 4 === 0 ? '#ed018c' : 'rgba(230, 238, 229, 0.3)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, w, h);
      }

      // Center optical lens spotlight
      const rad = Math.min(width, height) * 0.45;
      const spot = ctx.createRadialGradient(
        width * (0.48 + (pointerX - 0.5) * 0.15),
        height * 0.52,
        10,
        width * 0.5,
        height * 0.5,
        rad
      );
      spot.addColorStop(0, 'rgba(237, 1, 140, 0.22)');
      spot.addColorStop(0.55, 'rgba(230, 238, 229, 0.06)');
      spot.addColorStop(1, 'rgba(5, 5, 5, 0)');
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, width, height);
    };

    const drawBase = (t: number) => {
      ctx.fillStyle = '#060706';
      ctx.fillRect(0, 0, width, height);

      // Motion-blur vertical monolith silhouettes & horizontal scan streak (homage to PDF page 5)
      const pillars = [0.22, 0.5, 0.78];
      pillars.forEach((pxNorm, idx) => {
        const px = width * pxNorm + Math.sin(t * 0.9 + idx * 2) * 18;
        const grad = ctx.createRadialGradient(px, height * 0.42, 12, px, height * 0.5, width * 0.24);
        grad.addColorStop(0, idx === 1 ? 'rgba(237, 1, 140, 0.28)' : 'rgba(230, 238, 229, 0.24)');
        grad.addColorStop(0.5, 'rgba(230, 238, 229, 0.06)');
        grad.addColorStop(1, 'rgba(5, 5, 5, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      });

      // Horizontal motion blur scanlines
      for (let y = 0; y < height; y += 5) {
        const wave = Math.sin(y * 0.025 + t * 2.2) * 0.5 + 0.5;
        ctx.fillStyle = `rgba(230, 238, 229, ${(wave * 0.045).toFixed(3)})`;
        ctx.fillRect(0, y, width, 1.5);
      }

      // Signature horizontal slit across midpoint
      const splitY = height * 0.5;
      ctx.fillStyle = 'rgba(237, 1, 140, 0.45)';
      ctx.fillRect(0, splitY, width, 1);
    };

    const loop = (now: number) => {
      const t = (now - start) * 0.001;
      if (mode === 'reel') drawReel(t);
      else if (mode === 'motion') drawMotion(t);
      else if (mode === 'custom') drawCustom(t);
      else drawBase(t);

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [mode]);

  return <canvas ref={canvasRef} className={`ambient-canvas ${className}`.trim()} aria-hidden="true" />;
}
