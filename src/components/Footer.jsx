import React, { useRef } from 'react';
import { gsap, useGSAP, SplitText, MOTION_OK } from '../lib/gsap';
import { useTheme } from '../context/ThemeContext';
import { useAfterFirstPaint } from '../hooks/useLabMotion';

const LINKS = ['home', 'about', 'skills', 'experience', 'projects', 'contact'];

const SOCIALS = [
  { href: 'https://www.linkedin.com/in/r-siva-subramanaiam/', icon: 'fab fa-linkedin', label: 'LinkedIn' },
  { href: 'https://github.com/Siva-Subramaniam-DS', icon: 'fab fa-github', label: 'GitHub' },
  { href: 'https://x.com/SivaSubbu1_4_1', icon: 'fab fa-twitter', label: 'X (Twitter)' },
  { href: 'https://www.instagram.com/_siva_hokage_/?__pwa=1', icon: 'fab fa-instagram', label: 'Instagram' }
];

const Footer = () => {
  const { content } = useTheme();
  const ref = useRef(null);
  const ready = useAfterFirstPaint();

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        SplitText.create('.lab-footer-name', {
          type: 'chars',
          mask: 'chars',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.chars, {
              yPercent: 100,
              duration: 1,
              stagger: 0.03,
              scrollTrigger: { trigger: ref.current, start: 'top 95%', once: true }
            })
        });
      });
    },
    { scope: ref, dependencies: [ready] }
  );

  return (
    <footer className="lab-footer" ref={ref}>
      <div className="lab-container">
        <div className="lab-footer-top">
          <div>
            <p className="lab-mono lab-footer-kicker">{'// thanks for scrolling'}</p>
            <p className="lab-footer-tag">{content.footerTagline} · Chennai, India</p>
          </div>
          <nav aria-label="Footer" className="lab-footer-links">
            {LINKS.map((id) => (
              <a key={id} href={`#${id}`}>{id}</a>
            ))}
          </nav>
          <div className="lab-footer-socials">
            {SOCIALS.map(({ href, icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                <i className={icon} aria-hidden="true"></i>
              </a>
            ))}
          </div>
        </div>
        <p className="lab-footer-name">SIVA SUBRAMANIAM</p>
        <p className="lab-footer-copy lab-mono">
          © {new Date().getFullYear()} Siva Subramaniam R · Built with React &amp; GSAP
        </p>
      </div>
    </footer>
  );
};

export default Footer;
