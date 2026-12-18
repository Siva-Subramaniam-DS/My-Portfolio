import React, { useRef } from 'react';
import { gsap, useGSAP, ScrollTrigger, ScrollSmoother } from '../lib/gsap';

/** Floating "back to top" button with a progress ring drawn by scroll position. */
const ScrollToTop = () => {
  const ref = useRef(null);

  useGSAP(
    () => {
      const ring = ref.current.querySelector('.lab-top-ring');
      gsap.set(ref.current, { autoAlpha: 0, y: 20 });
      ScrollTrigger.create({
        start: 400,
        end: 'max',
        onToggle: (self) => gsap.to(ref.current, { autoAlpha: self.isActive ? 1 : 0, y: self.isActive ? 0 : 20, duration: 0.4 }),
        onUpdate: (self) => gsap.set(ring, { drawSVG: `0% ${Math.max(self.progress * 100, 0.1)}%` })
      });
    },
    { scope: ref }
  );

  const toTop = () => {
    const smoother = ScrollSmoother.get();
    if (smoother) smoother.scrollTo(0, true);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button type="button" className="lab-top" ref={ref} onClick={toTop} aria-label="Back to top">
      <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <circle className="lab-top-track" cx="24" cy="24" r="21" />
        <circle className="lab-top-ring" cx="24" cy="24" r="21" transform="rotate(-90 24 24)" />
      </svg>
      <i className="fas fa-arrow-up" aria-hidden="true"></i>
    </button>
  );
};

export default ScrollToTop;
