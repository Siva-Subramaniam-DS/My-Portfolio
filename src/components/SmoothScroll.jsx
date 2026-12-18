import React, { useLayoutEffect, useRef, useState } from 'react';
import { ScrollSmoother, ScrollTrigger, prefersReducedMotion } from '../lib/gsap';

const NAV_OFFSET = 72;

/**
 * Wraps the page in ScrollSmoother. Children render only after the smoother
 * exists, so every ScrollTrigger they create is measured against it.
 * Smoothing is desktop-only; touch devices keep native scrolling.
 */
const SmoothScroll = ({ children, fixed }) => {
  const wrapperRef = useRef(null);
  const contentRef = useRef(null);
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const reduced = prefersReducedMotion();
    const cores = navigator.hardwareConcurrency || 8;
    const memory = navigator.deviceMemory || 8;
    const saveData = navigator.connection?.saveData;
    const light = reduced || saveData || cores <= 4 || memory <= 4;
    const root = document.documentElement;
    let scrollIdle = 0;
    const markScrolling = () => {
      root.classList.add('is-scrolling');
      clearTimeout(scrollIdle);
      scrollIdle = window.setTimeout(() => root.classList.remove('is-scrolling'), 160);
    };
    // The smoother pins its wrapper, so the page's scroll events fire on window.
    window.addEventListener('scroll', markScrolling, { passive: true });

    const smoother = ScrollSmoother.create({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      // A shorter lag keeps the wheel feeling direct. Effects stay on the hero chips only.
      smooth: light ? 0 : 0.55,
      smoothTouch: false,
      effects: light ? false : '.lab-chip',
      normalizeScroll: false
    });

    const goTo = (hash) => {
      const target = hash && hash !== '#' ? document.querySelector(hash) : null;
      if (hash === '#home' || hash === '#') {
        smoother.scrollTo(0, !reduced);
      } else if (target) {
        smoother.scrollTo(target, !reduced, `top ${NAV_OFFSET}px`);
      }
    };

    // In-page links: the smoother owns scrolling, so route them through it.
    const onClick = (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey) return;
      const hash = link.getAttribute('href');
      if (hash.length > 1 && !document.querySelector(hash)) return;
      event.preventDefault();
      goTo(hash);
      history.replaceState(null, '', hash === '#home' ? window.location.pathname : hash);
    };
    document.addEventListener('click', onClick);

    setReady(true);

    // Arriving with a hash (e.g. a shared link to #projects).
    const initialHash = window.location.hash;
    const timer = initialHash ? setTimeout(() => goTo(initialHash), 400) : null;

    // Fonts and lazy images change layout after first paint.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      document.removeEventListener('click', onClick);
      window.removeEventListener('load', refresh);
      window.removeEventListener('scroll', markScrolling);
      clearTimeout(scrollIdle);
      root.classList.remove('is-scrolling');
      if (timer) clearTimeout(timer);
      smoother.kill();
    };
  }, []);

  // `fixed` UI (navbar, cursor, back-to-top) must live outside the transformed content.
  return (
    <>
      {ready && fixed}
      <div id="smooth-wrapper" ref={wrapperRef}>
        <div id="smooth-content" ref={contentRef}>
          {ready && children}
        </div>
      </div>
    </>
  );
};

export default SmoothScroll;
