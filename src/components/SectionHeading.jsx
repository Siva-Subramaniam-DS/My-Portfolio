import React, { useRef } from 'react';
import { gsap, useGSAP, SplitText, MOTION_OK } from '../lib/gsap';
import { useAfterFirstPaint } from '../hooks/useLabMotion';

const SCRAMBLE_CHARS = '01<>/\\_[]{}=+*#';

/**
 * Section title: a mono "// 03 · label" kicker that scrambles in (ScrambleText),
 * a heading revealed line by line from a mask (SplitText), and a hand-drawn
 * underline (DrawSVG).
 */
const SectionHeading = ({ index, label, title, intro }) => {
  const ref = useRef(null);
  const ready = useAfterFirstPaint();
  const kickerText = `// ${String(index).padStart(2, '0')} · ${label}`;

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const trigger = { trigger: ref.current, start: 'top 88%', once: true };

        SplitText.create('h2', {
          type: 'lines',
          mask: 'lines',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, { yPercent: 110, duration: 1.1, stagger: 0.08, scrollTrigger: trigger })
        });

        const kicker = ref.current.querySelector('.lab-kicker');
        kicker.textContent = '\u00a0';
        gsap.to(kicker, {
          duration: 1.2,
          ease: 'none',
          scrambleText: { text: kickerText, chars: SCRAMBLE_CHARS, revealDelay: 0.25, speed: 0.6 },
          scrollTrigger: trigger
        });

        gsap.from('.lab-heading-line path', { drawSVG: '0%', duration: 1.2, delay: 0.3, scrollTrigger: trigger });

        if (intro) {
          gsap.from('.lab-heading-intro', { y: 20, autoAlpha: 0, delay: 0.25, scrollTrigger: trigger });
        }
      });
    },
    { scope: ref, dependencies: [kickerText, ready] }
  );

  return (
    <header className="lab-heading" ref={ref}>
      <span className="lab-kicker" aria-hidden="true">{kickerText}</span>
      <h2>{title}</h2>
      <svg className="lab-heading-line" viewBox="0 0 120 10" aria-hidden="true" focusable="false">
        <path d="M2 6 C 28 1, 58 9, 86 4 S 112 3, 118 5" />
      </svg>
      {intro && <p className="lab-heading-intro">{intro}</p>}
    </header>
  );
};

export default SectionHeading;
