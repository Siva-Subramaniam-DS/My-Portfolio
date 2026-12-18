import React, { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK, FINE_POINTER } from '../lib/gsap';

const INTERACTIVE = 'a, button, input, textarea, select, label, [role="button"], .pc-card';

/**
 * Dot + trailing ring cursor (desktop with a mouse only).
 * Uses quickTo for movement and one delegated listener for hover states.
 */
const CustomCursor = () => {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const dot = ref.current.querySelector('.lab-cursor-dot');
        const ring = ref.current.querySelector('.lab-cursor-ring');
        document.documentElement.classList.add('has-lab-cursor');
        gsap.set([dot, ring], { xPercent: -50, yPercent: -50, autoAlpha: 0 });

        const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3' });
        const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3' });
        const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3' });
        const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3' });

        let shown = false;
        const move = (event) => {
          if (!shown) {
            shown = true;
            gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 });
          }
          dotX(event.clientX);
          dotY(event.clientY);
          ringX(event.clientX);
          ringY(event.clientY);
        };
        const over = (event) => {
          const hit = event.target.closest(INTERACTIVE);
          gsap.to(ring, { scale: hit ? 1.8 : 1, duration: 0.3 });
          ring.classList.toggle('is-hover', Boolean(hit));
        };
        const leave = () => {
          shown = false;
          gsap.to([dot, ring], { autoAlpha: 0, duration: 0.3 });
        };
        const down = () => gsap.to(ring, { scale: 0.8, duration: 0.15 });
        const up = (event) => over(event);

        window.addEventListener('pointermove', move, { passive: true });
        document.addEventListener('pointerover', over);
        document.documentElement.addEventListener('pointerleave', leave);
        window.addEventListener('pointerdown', down);
        window.addEventListener('pointerup', up);

        return () => {
          document.documentElement.classList.remove('has-lab-cursor');
          window.removeEventListener('pointermove', move);
          document.removeEventListener('pointerover', over);
          document.documentElement.removeEventListener('pointerleave', leave);
          window.removeEventListener('pointerdown', down);
          window.removeEventListener('pointerup', up);
        };
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} aria-hidden="true">
      <div className="lab-cursor-dot" />
      <div className="lab-cursor-ring" />
    </div>
  );
};

export default CustomCursor;
