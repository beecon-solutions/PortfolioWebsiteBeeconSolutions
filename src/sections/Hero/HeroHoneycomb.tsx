import { useEffect, useRef } from 'react';

interface HeroHoneycombProps {
  isDark: boolean;
  /** Reference to the Hero <section> so pointer tracking works over text & logo too. */
  containerRef: React.RefObject<HTMLElement | null>;
}

interface HexCell {
  cx: number;
  cy: number;
  glow: number; // Current smoothed cursor glow [0..1]
  baseTint: number; // Subtle deterministic honey tint matching reference feel
}

/** Deterministic pseudo-random [0..1) so ambient cell tints stay stable on resize. */
function hashCoord(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/** Traces a regular pointy-top hexagon centered at (cx, cy). */
function traceHex(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 30);
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

/**
 * Full-hero interactive glowing honeycomb canvas.
 * - Lazy-loaded chunk mounted after hydration (zero SSR mismatch, minimal initial JS).
 * - Only cells near the cursor/finger glow, with silky trailing decay.
 * - Runs rAF on demand and pauses completely when idle or scrolled out of view.
 * - Respects prefers-reduced-motion (static crisp grid, zero animation loop).
 */
export default function HeroHoneycomb({ isDark, containerRef }: HeroHoneycombProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(isDark);
  themeRef.current = isDark;

  const drawStaticRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    drawStaticRef.current?.();
  }, [isDark]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    if (!canvas || !host) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let radius = 56;
    let cells: HexCell[] = [];

    const pointer = { x: -9999, y: -9999, active: false };
    let rafId = 0;
    let lastTime = 0;
    let visible = true;

    const buildGrid = () => {
      const rect = host.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));

      dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Slightly tighter honeycomb on compact screens so pattern stays balanced
      radius = width < 640 ? 40 : width < 1024 ? 50 : 58;
      const gap = width < 640 ? 6 : 8;
      const pitchX = Math.sqrt(3) * (radius + gap * 0.5);
      const pitchY = 1.5 * (radius + gap * 0.5);

      const cols = Math.ceil(width / pitchX) + 3;
      const rows = Math.ceil(height / pitchY) + 3;

      const next: HexCell[] = [];
      for (let row = -1; row < rows; row++) {
        const offsetX = row % 2 !== 0 ? pitchX * 0.5 : 0;
        for (let col = -1; col < cols; col++) {
          const cx = col * pitchX + offsetX;
          const cy = row * pitchY;
          const h = hashCoord(col, row);
          const baseTint = h > 0.84 ? 0.045 : h > 0.68 ? 0.024 : 0;
          next.push({ cx, cy, glow: 0, baseTint });
        }
      }
      cells = next;
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);

      const dark = themeRef.current;
      const glowRadius = width < 640 ? 155 : 220;
      const glowRadiusSq = glowRadius * glowRadius;

      // Exponential smoothing independent of refresh rate (60Hz / 120Hz / 144Hz)
      const riseFactor = 1 - Math.exp(-dt * 18);
      const fallFactor = 1 - Math.exp(-dt * 4.2);

      let anyAnimating = false;

      // Base stroke colors
      const baseStroke = dark ? '255, 214, 41' : '184, 125, 0';
      const baseStrokeAlpha = dark ? 0.13 : 0.16;

      // Pass 1: Quiet base honeycomb + subtle ambient honey tint
      ctx.lineWidth = 1.1;
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];

        if (!reducedMotion) {
          let target = 0;
          if (pointer.active) {
            const dx = cell.cx - pointer.x;
            const dy = cell.cy - pointer.y;
            const dSq = dx * dx + dy * dy;
            if (dSq < glowRadiusSq) {
              const norm = 1 - Math.sqrt(dSq) / glowRadius;
              // Smooth cubic falloff so only hexagons right around the cursor light up
              target = norm * norm * (3 - 2 * norm);
            }
          }

          const factor = target > cell.glow ? riseFactor : fallFactor;
          cell.glow += (target - cell.glow) * factor;
          if (cell.glow < 0.004 && target === 0) {
            cell.glow = 0;
          } else {
            anyAnimating = true;
          }
        }

        traceHex(ctx, cell.cx, cell.cy, radius);

        if (cell.baseTint > 0) {
          ctx.fillStyle = dark
            ? `rgba(255, 214, 41, ${cell.baseTint})`
            : `rgba(255, 214, 41, ${cell.baseTint * 1.35})`;
          ctx.fill();
        }

        ctx.strokeStyle = `rgba(${baseStroke}, ${baseStrokeAlpha})`;
        ctx.stroke();
      }

      // Pass 2: Glowing hexagons strictly around the cursor
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const g = cell.glow;
        if (g <= 0.005) continue;

        traceHex(ctx, cell.cx, cell.cy, radius);

        // Warm honey fill glow inside nearby cells
        const fillAlpha = dark ? g * 0.22 : g * 0.28;
        ctx.fillStyle = `rgba(255, 214, 41, ${fillAlpha.toFixed(3)})`;
        ctx.fill();

        // Crisp illuminated golden rim with soft outer bloom on desktop
        ctx.save();
        if (!isCoarse && g > 0.12) {
          ctx.shadowColor = dark
            ? `rgba(255, 214, 41, ${(g * 0.72).toFixed(3)})`
            : `rgba(217, 150, 0, ${(g * 0.45).toFixed(3)})`;
          ctx.shadowBlur = 14 * g;
        }
        ctx.lineWidth = 1.15 + g * 1.15;
        ctx.strokeStyle = dark
          ? `rgba(255, 218, 68, ${Math.min(1, 0.18 + g * 0.82).toFixed(3)})`
          : `rgba(204, 138, 0, ${Math.min(0.95, 0.2 + g * 0.75).toFixed(3)})`;
        ctx.stroke();
        ctx.restore();
      }

      return anyAnimating;
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!visible) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000 || 1 / 60));
      lastTime = now;

      const keepGoing = draw(dt);
      if (keepGoing && visible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (rafId || !visible || reducedMotion) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    drawStaticRef.current = () => {
      draw(1 / 60);
      if (pointer.active) wake();
    };

    // Map viewport pointer coordinates into canvas-local coordinates
    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        clientX >= rect.left - 12 &&
        clientX <= rect.right + 12 &&
        clientY >= rect.top - 12 &&
        clientY <= rect.bottom + 12;

      if (!inside) {
        if (pointer.active) {
          pointer.active = false;
          wake();
        }
        return;
      }

      pointer.x = clientX - rect.left;
      pointer.y = clientY - rect.top;
      pointer.active = true;
      wake();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      updatePointer(e.clientX, e.clientY);
    };

    const onPointerUp = () => {
      if (!isCoarse) return;
      pointer.active = false;
      wake();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      wake();
    };

    const onWindowBlur = () => {
      pointer.active = false;
      wake();
    };

    buildGrid();
    draw(1 / 60);

    const resizeObserver = new ResizeObserver(() => {
      buildGrid();
      draw(1 / 60);
    });
    resizeObserver.observe(host);

    // Observe the Hero section so rAF pauses when scrolled past it
    const observeTarget = containerRef.current ?? host;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) {
          draw(1 / 60);
          if (pointer.active) wake();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(observeTarget);

    if (!reducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      window.addEventListener('pointerdown', onPointerDown, { passive: true });
      window.addEventListener('pointerup', onPointerUp, { passive: true });
      window.addEventListener('pointercancel', onPointerUp, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave, { passive: true });
      window.addEventListener('blur', onWindowBlur);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('blur', onWindowBlur);
      drawStaticRef.current = null;
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none block h-full w-full"
    />
  );
}
