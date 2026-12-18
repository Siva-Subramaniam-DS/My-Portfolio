import React, { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap';
import { useTheme } from '../context/ThemeContext';
import { useReveal, useAfterFirstPaint } from '../hooks/useLabMotion';
import SectionHeading from './SectionHeading';

const STATS = [
  { value: 2, suffix: '+', label: 'Years experience' },
  { value: 20, suffix: '+', label: 'Projects completed' },
  { value: 10, suffix: '', label: 'Happy clients' },
  { value: 3, suffix: '', label: 'Awards' }
];

const DETAILS = [
  { icon: 'fas fa-location-dot', label: 'Location', value: 'Mylapore, Chennai 600004' },
  { icon: 'fas fa-envelope', label: 'Email', value: 'sivasubramaniam141@gmail.com', href: 'mailto:sivasubramaniam141@gmail.com' },
  { icon: 'fas fa-phone', label: 'Phone', value: '+91 91509 08294', href: 'tel:+919150908294' },
  { icon: 'fas fa-language', label: 'Languages', value: 'English, Tamil' }
];

const About = () => {
  const { content } = useTheme();
  const ref = useRef(null);
  const ready = useAfterFirstPaint();
  useReveal(ref);

  // Count the stat tiles up when they scroll into view.
  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray('.lab-stat-value').forEach((el) => {
          const target = Number(el.dataset.value);
          const counter = { n: 0 };
          gsap.to(counter, {
            n: target,
            duration: 1.6,
            ease: 'power2.out',
            snap: { n: 1 },
            onUpdate: () => {
              el.firstChild.nodeValue = String(counter.n);
            },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true }
          });
        });
      });
    },
    { scope: ref, dependencies: [ready] }
  );

  return (
    <section id="about" className="lab-section" ref={ref}>
      <div className="lab-container">
        <SectionHeading index={1} label="about" title={content.aboutTitle} />

        <div className="lab-bento">
          <article className="lab-tile lab-tile-intro" data-reveal>
            <span className="lab-tile-label lab-mono">whoami</span>
            <p className="lab-lead">
              AI &amp; ML Consultant building scalable machine-learning systems with computer vision and deep
              learning (PyTorch, TensorFlow).
            </p>
            <p>
              I work end to end: from model to AI automation to production on Docker, Kubernetes, and Google
              Cloud. Before AI, I was an AS/400 programmer for Caterpillar (Netherlands), working with JD Edwards
              ERP and manufacturing systems.
            </p>
          </article>

          <article className="lab-tile lab-tile-now" data-reveal>
            <span className="lab-tile-label lab-mono">now</span>
            <h3>AI-ML Consultant</h3>
            <p>Innova8s Pte Ltd · since Jul 2025</p>
            <span className="lab-pulse" aria-hidden="true" />
          </article>

          <div className="lab-stats" data-stagger>
            {STATS.map(({ value, suffix, label }) => (
              <div key={label} className="lab-tile lab-stat">
                <span className="lab-stat-value" data-value={value}>
                  {value}
                  <span className="lab-stat-suffix">{suffix}</span>
                </span>
                <span className="lab-stat-label">{label}</span>
              </div>
            ))}
          </div>

          <article className="lab-tile lab-tile-summary" data-reveal>
            <span className="lab-tile-label lab-mono">summary</span>
            <p>
              AI engineer with over 2 years of professional experience building web applications and training
              machine-learning models. I write efficient, maintainable code, keep up with new tools, and enjoy
              turning complex problems into simple solutions.
            </p>
            <p>
              On the back end I work in Python with Flask and Django, alongside responsive front ends, and I
              have delivered projects for a range of clients.
            </p>
          </article>

          <ul className="lab-tile lab-tile-details" data-reveal>
            {DETAILS.map(({ icon, label, value, href }) => (
              <li key={label}>
                <i className={icon} aria-hidden="true"></i>
                <span className="lab-detail-label">{label}</span>
                {href ? <a href={href}>{value}</a> : <span>{value}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;
