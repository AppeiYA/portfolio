import { useEffect, useRef } from 'react';

const CELL = 32; // Matches the minor grid square in tokens.css.
const INSET = 2; // Leaves the faint grid lines visible around each fill.
const FILL_SPAN = 120; // Wave travel (px) for a box to fill up with white.
const FADE_SPAN = 440; // Wave travel (px) for a full box to fade back out.
const TRAVEL_SECONDS = 7; // Time for one wave to sweep from top-left to bottom-right.
const REST_SECONDS = 1.8; // Calm pause on the plain faint grid between waves.
const LIGHT_PEAK_ALPHA = 0.95; // Pure white over the warm paper background.
const DARK_PEAK_ALPHA = 0.14; // Soft white glow on dark so text stays readable.

// Animated background: grid boxes fill with white in a wave from the top-left
// corner to the bottom-right corner, fading from top to bottom along the wave.
// With reduced motion, only the static faint grid is shown.
export function GridBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width = 0;
    let height = 0;
    let diagonal = 1;
    let ux = 0;
    let uy = 0;
    let rowFade = new Float32Array(0);
    let raf = 0;
    let lastTime = 0;
    let elapsed = 0;
    let dark = document.documentElement.dataset.theme === 'dark';

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Unit vector and length of the top-left to bottom-right diagonal.
      diagonal = Math.hypot(width, height) || 1;
      ux = width / diagonal;
      uy = height / diagonal;

      // Vertical falloff along the wave: brightest at the top, fading to a soft
      // third at the bottom so the diagonal sweep still reaches bottom-right.
      const rows = Math.ceil(height / CELL);
      rowFade = new Float32Array(rows);
      for (let row = 0; row < rows; row++) {
        const y = Math.min(1, ((row + 0.5) * CELL) / height);
        rowFade[row] = 1 - 0.7 * y;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const cycle = TRAVEL_SECONDS + REST_SECONDS;
      const phase = (elapsed % cycle) / TRAVEL_SECONDS;
      if (phase >= 1) return; // Between waves: rest on the faint grid.

      const bandSpan = FILL_SPAN + FADE_SPAN;
      const wavePos = phase * (diagonal + bandSpan);
      const size = CELL - INSET * 2;
      const peakAlpha = dark ? DARK_PEAK_ALPHA : LIGHT_PEAK_ALPHA;

      ctx.fillStyle = 'rgb(255, 255, 255)';
      const cols = Math.ceil(width / CELL);
      const rows = Math.ceil(height / CELL);

      for (let row = 0; row < rows; row++) {
        const fadeY = rowFade[row];
        if (fadeY <= 0.002) continue;
        const rowOffset = (row + 0.5) * CELL * uy;
        const baseS = wavePos - rowOffset;

        for (let col = 0; col < cols; col++) {
          const s = baseS - (col + 0.5) * CELL * ux;
          if (s <= 0 || s >= bandSpan) continue;

          let fill = 1;
          let envelope = 1;
          if (s < FILL_SPAN) {
            const t = s / FILL_SPAN;
            fill = 1 - (1 - t) * (1 - t); // Box fills upward with white.
            envelope = t * t * (3 - 2 * t); // Smooth fade-in as it fills.
          } else {
            const t = (s - FILL_SPAN) / FADE_SPAN;
            envelope = 0.5 + 0.5 * Math.cos(Math.PI * t); // Silky fade-out behind the wave.
          }

          const alpha = peakAlpha * envelope * fadeY;
          if (alpha < 0.003) continue;

          const x = col * CELL + INSET;
          const y = row * CELL + INSET;
          const h = size * fill;
          ctx.globalAlpha = alpha;
          ctx.fillRect(x, y + (size - h), size, h);
        }
      }

      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (lastTime === 0) lastTime = now;
      // Clamp delta so tab switches never jump the wave position.
      elapsed += Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      draw();
    };

    const syncLoop = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      lastTime = 0;
      if (motionQuery.matches || document.hidden) {
        ctx.clearRect(0, 0, width, height);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const themeObserver = new MutationObserver(() => {
      dark = document.documentElement.dataset.theme === 'dark';
    });

    resize();
    syncLoop();

    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', syncLoop);
    motionQuery.addEventListener('change', syncLoop);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', syncLoop);
      motionQuery.removeEventListener('change', syncLoop);
      themeObserver.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="grid-bg z-0">
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
