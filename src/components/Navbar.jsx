import React, { useRef, useState } from 'react';
import { gsap, useGSAP, ScrollTrigger, MOTION_OK } from '../lib/gsap';
import { useTheme } from '../context/ThemeContext';
import { soundManager } from '../utils/soundUtils';

const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' }
];

const Navbar = () => {
  const navRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const { isDark, toggleTheme } = useTheme();

  // Scroll progress, hide-on-scroll-down, and which section is in view.
  useGSAP(
    () => {
      const progress = gsap.quickSetter('.lab-nav-progress', 'scaleX');
      let hidden = false;
      let lastActive = 'home';

      // Cached scroll ranges. Reading layout (getBoundingClientRect) on every
      // frame is what made scrolling feel heavy.
      const ranges = LINKS.flatMap(({ id }) => {
        const trigger = document.getElementById(id);
        if (!trigger) return [];
        return [ScrollTrigger.create({ trigger, start: 'top 40%', end: 'bottom 40%' })];
      });
      let blogAttached = ranges.some((range) => range.trigger.id === 'blog');

      const progressTrigger = ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          progress(self.progress);

          const shouldHide = self.direction === 1 && self.scroll() > 240;
          if (shouldHide !== hidden) {
            hidden = shouldHide;
            gsap.to(navRef.current, { yPercent: hidden ? -110 : 0, duration: 0.45, ease: 'power3.out' });
          }

          if (!blogAttached) {
            const blog = document.getElementById('blog');
            if (blog) {
              blogAttached = true;
              ranges.push(ScrollTrigger.create({
                trigger: blog,
                start: 'top 40%',
                end: 'bottom 40%'
              }));
            }
          }

          const y = self.scroll();
          let current = 'home';
          ranges.forEach((range) => {
            if (y >= range.start && y < range.end) current = range.trigger.id;
          });
          if (current !== lastActive) {
            lastActive = current;
            setActive(current);
          }
        }
      });

      return () => {
        progressTrigger.kill();
        ranges.forEach((range) => range.kill());
      };
    },
    { scope: navRef }
  );

  // Slide the highlight pill under the active link (desktop).
  useGSAP(
    () => {
      const link = navRef.current.querySelector(`.lab-nav-links a[data-id="${active}"]`);
      const pill = navRef.current.querySelector('.lab-nav-pill');
      if (!link || !pill) return;
      gsap.to(pill, {
        x: link.offsetLeft,
        width: link.offsetWidth,
        autoAlpha: 1,
        duration: 0.5,
        ease: 'power3.out'
      });
    },
    { scope: navRef, dependencies: [active] }
  );

  // Mobile menu: panel slides in, links stagger.
  useGSAP(
    () => {
      if (!menuOpen) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('.lab-mobile-menu', { clipPath: 'inset(0 0 100% 0)', duration: 0.6, ease: 'power3.out' });
        gsap.from('.lab-mobile-menu a', { y: 24, autoAlpha: 0, stagger: 0.05, delay: 0.15 });
      });
    },
    { scope: navRef, dependencies: [menuOpen] }
  );

  const toggleMenu = () => {
    soundManager.playClick();
    setMenuOpen((open) => !open);
  };

  const onThemeClick = () => {
    soundManager.playPop();
    gsap.fromTo('.lab-theme-btn i', { rotate: -90, scale: 0.4 }, { rotate: 0, scale: 1, duration: 0.5, ease: 'back.out(2)' });
    toggleTheme();
  };

  return (
    <header className="lab-nav" ref={navRef}>
      <div className="lab-nav-inner">
        <a href="#home" className="lab-logo" aria-label="Siva Subramaniam R, back to top">
          <span className="lab-logo-mark">SS</span>
          <span className="lab-logo-text">siva<span>.ai</span></span>
        </a>

        <nav aria-label="Primary">
          <ul className="lab-nav-links">
            <li className="lab-nav-pill" aria-hidden="true" />
            {LINKS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  data-id={id}
                  className={active === id ? 'is-active' : ''}
                  aria-current={active === id ? 'true' : undefined}
                  onClick={() => soundManager.playClick()}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lab-nav-actions">
          <button
            type="button"
            className="lab-icon-btn lab-theme-btn"
            onClick={onThemeClick}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Light theme' : 'Dark theme'}
          >
            <i className={isDark ? 'fas fa-sun' : 'fas fa-moon'} aria-hidden="true"></i>
          </button>
          <button
            type="button"
            className={`lab-icon-btn lab-burger ${menuOpen ? 'is-open' : ''}`}
            onClick={toggleMenu}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="lab-mobile-menu"
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      <div className="lab-nav-progress" aria-hidden="true" />

      {menuOpen && (
        <div className="lab-mobile-menu" id="lab-mobile-menu">
          {LINKS.map(({ id, label }, index) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              <span className="lab-mono">0{index + 1}</span> {label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;
