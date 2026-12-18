import { useEffect, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, MOTION_OK, FINE_POINTER } from '../lib/gsap';

/*
 * Below-the-fold motion is set up after the first paint, one section per idle
 * slot. Setting up every section at mount forced several full-page layouts in
 * a single multi-second task before anything was drawn; on a phone the page
 * stayed blank. Sections start visible, so nothing is hidden while waiting.
 */
const queue = [];
let pumping = false;

const whenIdle = (callback) => {
  if ('requestIdleCallback' in window) window.requestIdleCallback(callback, { timeout: 800 });
  else window.setTimeout(callback, 32);
};

const pump = () => {
  const next = queue.shift();
  if (next) next();
  if (queue.length) whenIdle(pump);
  else pumping = false;
};

const enqueue = (release) => {
  queue.push(release);
  if (pumping) return;
  pumping = true;
  // rAF + timeout: run after the frame that paints the hero has been produced.
  window.requestAnimationFrame(() => window.setTimeout(() => whenIdle(pump), 0));
};

/** False on mount; true once this component's turn in the idle queue comes. */
export const useAfterFirstPaint = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let alive = true;
    enqueue(() => {
      if (alive) setReady(true);
    });
    return () => {
      alive = false;
    };
  }, []);
  return ready;
};

/**
 * Scroll reveals inside `scope`:
 *  - [data-reveal]       fades up on its own
 *  - [data-stagger] > *  children enter in batches (ScrollTrigger.batch)
 * Content stays visible when the user prefers reduced motion.
 */
export const useReveal = (scope, dependencies = []) => {
  const ready = useAfterFirstPaint();
  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray('[data-reveal]').forEach((el) => {
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 1,
            scrollTrigger: { trigger: el, start: 'top 90%', once: true }
          });
        });

        gsap.utils.toArray('[data-stagger]').forEach((group) => {
          const items = Array.from(group.children);
          if (!items.length) return;
          gsap.set(items, { y: 36, autoAlpha: 0 });
          ScrollTrigger.batch(items, {
            start: 'top 92%',
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08, overwrite: true })
          });
        });
      });
    },
    { scope, dependencies: [ready, ...dependencies] }
  );
};

/** Elements with [data-magnetic] lean toward the pointer (desktop only). */
export const useMagnetic = (scope) => {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const cleanups = gsap.utils.toArray('[data-magnetic]').map((el) => {
          const strength = Number(el.dataset.magnetic) || 0.35;
          const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
          const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });
          const move = (event) => {
            const rect = el.getBoundingClientRect();
            xTo((event.clientX - rect.left - rect.width / 2) * strength);
            yTo((event.clientY - rect.top - rect.height / 2) * strength);
          };
          const leave = () => {
            xTo(0);
            yTo(0);
          };
          el.addEventListener('pointermove', move);
          el.addEventListener('pointerleave', leave);
          return () => {
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerleave', leave);
          };
        });
        return () => cleanups.forEach((cleanup) => cleanup());
      });
    },
    { scope }
  );
};
