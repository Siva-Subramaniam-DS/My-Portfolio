import React, { useRef } from 'react';
import { gsap, useGSAP, SplitText, ScrollSmoother, MOTION_OK } from '../lib/gsap';
import { useTheme } from '../context/ThemeContext';
import { useMagnetic } from '../hooks/useLabMotion';
import P1Image from '../assets/P1.webp';

const ROLES = [
  'AI & ML Engineer',
  'Computer Vision Builder',
  'Multi-agent Systems',
  'Python Developer',
  'Data Scientist'
];

const SOCIALS = [
  { href: 'https://www.linkedin.com/in/r-siva-subramanaiam/', icon: 'fab fa-linkedin', label: 'LinkedIn' },
  { href: 'https://github.com/Siva-Subramaniam-DS', icon: 'fab fa-github', label: 'GitHub' },
  { href: 'https://x.com/SivaSubbu1_4_1', icon: 'fab fa-twitter', label: 'X (Twitter)' },
  { href: 'https://www.instagram.com/_siva_hokage_/?__pwa=1', icon: 'fab fa-instagram', label: 'Instagram' }
];

const RING = 'M200,14 a186,186 0 1,1 -0.01,0';

const Hero = () => {
  const { content } = useTheme();
  const heroRef = useRef(null);
  useMagnetic(heroRef);

  useGSAP(
    (context, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // Parallax chips (ScrollSmoother effects are added after the smoother exists).
        const smoother = ScrollSmoother.get();
        if (smoother && smoother.smooth() > 0) {
          smoother.effects('.lab-chip', { speed: (i, el) => el.dataset.speed, lag: 0 });
        }

        // Hold the hero until the web font is ready, so SplitText measures real line breaks.
        const stage = gsap.utils.toArray('.lab-hero-copy, .lab-hero-visual');
        gsap.set(stage, { autoAlpha: 0 });
        let started = false;
        const start = contextSafe(() => {
          if (started) return;
          started = true;
          gsap.set(stage, { autoAlpha: 1 });
          playIntro();
        });
        const fallback = setTimeout(start, 1200);
        if (document.fonts) document.fonts.ready.then(start);
        else start();
        return () => {
          started = true;
          clearTimeout(fallback);
        };
      });

      function playIntro() {
        heroRef.current.querySelector('.lab-role-text').textContent = '\u00a0';
        const split = SplitText.create('.lab-hero-title', { type: 'lines,chars', mask: 'lines' });
        const intro = gsap.timeline({ defaults: { ease: 'lab' } });

        intro
          .from('.lab-status', { y: 16, autoAlpha: 0, duration: 0.7 })
          .from(split.chars, { yPercent: 120, rotate: 8, duration: 1.1, stagger: 0.025 }, '-=0.4')
          .from('.lab-hero-role', { autoAlpha: 0, duration: 0.4 }, '-=0.6')
          .to('.lab-role-text', {
            duration: 1.1,
            ease: 'none',
            scrambleText: { text: ROLES[0], chars: '01<>/_#', speed: 0.5 }
          }, '<')
          .from('.lab-hero-sub, .lab-hero-ctas > *, .lab-hero-meta > *, .lab-hero-socials a', {
            y: 24,
            autoAlpha: 0,
            stagger: 0.06,
            duration: 0.8
          }, '-=0.7')
          .from('.lab-portrait-img', { clipPath: 'circle(0% at 50% 50%)', scale: 1.15, duration: 1.4, ease: 'power3.inOut' }, 0.3)
          .from('.lab-orbit .draw', { drawSVG: '0%', duration: 1.6, stagger: 0.15, ease: 'power2.inOut' }, 0.5)
          .from('.lab-orbit .node', { scale: 0, transformOrigin: '50% 50%', stagger: 0.1, duration: 0.5, ease: 'back.out(3)' }, 1.4)
          .from('.lab-chip', { scale: 0.6, autoAlpha: 0, stagger: 0.12, duration: 0.7, ease: 'back.out(2)' }, 1.2);

        // "Data packets" travelling around the ring.
        gsap.utils.toArray('.lab-orbit .packet').forEach((dot, i) => {
          gsap.to(dot, {
            motionPath: { path: '#lab-ring', align: '#lab-ring', alignOrigin: [0.5, 0.5], start: i * 0.5, end: i * 0.5 + 1 },
            duration: 9 + i * 3,
            repeat: -1,
            ease: 'none'
          });
        });
        gsap.to('.lab-orbit .spin', { rotation: 360, svgOrigin: '200 200', duration: 60, repeat: -1, ease: 'none' });

        // Role line cycles through ROLES.
        const cycle = gsap.timeline({ repeat: -1, delay: 3.2 });
        [...ROLES.slice(1), ROLES[0]].forEach((role) => {
          cycle.to('.lab-role-text', {
            duration: 1,
            ease: 'none',
            scrambleText: { text: role, chars: '01<>/_#', speed: 0.45 }
          }, '+=2.4');
        });

        // Gentle float on the portrait.
        gsap.to('.lab-portrait', { y: -12, duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      }
    },
    { scope: heroRef }
  );

  return (
    <section id="home" className="lab-section lab-hero" ref={heroRef}>
      <div className="lab-container lab-hero-grid">
        <div className="lab-hero-copy">
          <p className="lab-status">
            <span className="lab-status-dot" aria-hidden="true" />
            Open to AI / ML roles · Chennai, India
          </p>
          <h1 className="lab-hero-title">{content.heroTitle}</h1>
          <p className="lab-hero-role">
            <span className="lab-mono lab-prompt" aria-hidden="true">&gt;_</span>
            <span className="lab-role-text">{ROLES[0]}</span>
            <span className="lab-caret" aria-hidden="true" />
          </p>
          <p className="lab-hero-sub">{content.heroSubtitle}</p>
          <div className="lab-hero-ctas">
            <a href="#projects" className="lab-btn primary" data-magnetic="0.3">
              View projects <i className="fas fa-arrow-right" aria-hidden="true"></i>
            </a>
            <a href="#contact" className="lab-btn ghost" data-magnetic="0.3">
              Get in touch
            </a>
          </div>
          <dl className="lab-hero-meta">
            <div><dt>Experience</dt><dd>2+ yrs</dd></div>
            <div><dt>Projects</dt><dd>20+</dd></div>
            <div><dt>Patent</dt><dd>2024</dd></div>
          </dl>
          <div className="lab-hero-socials">
            {SOCIALS.map(({ href, icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} data-magnetic="0.5">
                <i className={icon} aria-hidden="true"></i>
              </a>
            ))}
          </div>
        </div>

        <div className="lab-hero-visual">
          <div className="lab-portrait">
            <svg className="lab-orbit" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
              <defs>
                <linearGradient id="lab-ring-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="var(--lab-cyan)" />
                  <stop offset="1" stopColor="var(--lab-violet)" />
                </linearGradient>
              </defs>
              <path id="lab-ring" className="draw ring" d={RING} />
              <g className="spin">
                <circle className="ring-dashed" cx="200" cy="200" r="198" />
              </g>
              <path className="draw trace" d="M332,68 L360,40 H396" />
              <path className="draw trace" d="M68,332 L40,360 H4" />
              <path className="draw trace" d="M386,236 H398" />
              <path className="draw trace" d="M14,150 H2" />
              <circle className="node" cx="396" cy="40" r="4" />
              <circle className="node" cx="4" cy="360" r="4" />
              <circle className="packet" r="5" />
              <circle className="packet alt" r="4" />
            </svg>
            <div className="lab-portrait-img">
              <img src={P1Image} alt="Portrait of Siva Subramaniam R" fetchPriority="high" />
            </div>
            <span className="lab-chip c1" data-speed="1.12"><i className="fas fa-brain" aria-hidden="true"></i> PyTorch · TensorFlow</span>
            <span className="lab-chip c2" data-speed="0.9"><i className="fas fa-eye" aria-hidden="true"></i> Computer Vision</span>
            <span className="lab-chip c3" data-speed="1.06"><i className="fas fa-cloud" aria-hidden="true"></i> GCP · Docker · K8s</span>
          </div>
        </div>
      </div>

      <a href="#about" className="lab-scroll-cue" aria-label="Scroll to About">
        <span className="lab-mono">scroll</span>
        <span className="lab-scroll-line" aria-hidden="true" />
      </a>
    </section>
  );
};

export default Hero;
