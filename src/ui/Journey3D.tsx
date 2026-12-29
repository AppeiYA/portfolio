import { lazy, Suspense, useEffect, useRef, useState } from 'react';

// The 3D code loads only after the text is on the page.
const JourneyScene = lazy(() => import('../scene/JourneyScene'));

// Sky zone for each part of the page: intro and About, skills, projects,
// AVA, experience, contact.
const ZONE_SECTIONS: [string, number][] = [
  ['response', 5],
  ['database', 4],
  ['queue', 3],
  ['services', 2],
  ['gateway', 1],
  ['client', 0],
];

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export function Journey3D() {
  const [supported, setSupported] = useState(false);
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [light, setLight] = useState(false);
  const [zone, setZone] = useState(0);
  const progress = useRef(0);

  // Check WebGL and the visitor's motion and device settings.
  useEffect(() => {
    if (!hasWebGL()) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const phoneQuery = window.matchMedia('(max-width: 767px)');
    const sync = () => {
      setReduced(motionQuery.matches);
      setLight(phoneQuery.matches || (navigator.hardwareConcurrency ?? 8) <= 4);
    };
    sync();
    motionQuery.addEventListener('change', sync);
    phoneQuery.addEventListener('change', sync);
    setSupported(true);

    return () => {
      motionQuery.removeEventListener('change', sync);
      phoneQuery.removeEventListener('change', sync);
    };
  }, []);

  // Scroll progress from the first stop (Client) to the last stop (Database),
  // and the page part in the middle of the screen for the sky.
  useEffect(() => {
    if (!supported) return;

    const update = () => {
      const start = document.getElementById('client');
      const end = document.getElementById('database');
      const center = window.scrollY + window.innerHeight * 0.5;

      if (start && end) {
        const top = start.getBoundingClientRect().top + window.scrollY;
        const bottom = end.getBoundingClientRect().bottom + window.scrollY;
        const span = Math.max(bottom - top, 1);
        progress.current = Math.min(1, Math.max(0, (center - top) / span));
      }

      let next = 0;
      for (const [id, value] of ZONE_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top + window.scrollY <= center) {
          next = value;
          break;
        }
      }
      setZone((current) => (current === next ? current : next));
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();

    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [supported]);

  // Mount the scene after the page has loaded and the browser is idle.
  useEffect(() => {
    if (!supported) return;

    let cancelled = false;
    const mount = () => {
      if (!cancelled) setReady(true);
    };
    const schedule = () => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(mount, { timeout: 1500 });
      } else {
        window.setTimeout(mount, 500);
      }
    };

    if (document.readyState === 'complete') {
      schedule();
    } else {
      window.addEventListener('load', schedule, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', schedule);
    };
  }, [supported]);

  if (!supported || !ready) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Suspense fallback={null}>
        <JourneyScene progressRef={progress} zone={zone} reduced={reduced} light={light} />
      </Suspense>
    </div>
  );
}
