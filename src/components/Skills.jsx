import React, { useRef } from 'react';
import { gsap, useGSAP, Observer, MOTION_OK } from '../lib/gsap';
import { useTheme } from '../context/ThemeContext';
import { useReveal, useAfterFirstPaint } from '../hooks/useLabMotion';
import SectionHeading from './SectionHeading';

const TECHNICAL = [
  {
    icon: 'fas fa-brain',
    title: 'AI & Machine Learning',
    items: ['Deep Learning', 'Computer Vision', 'Neural Networks', 'PyTorch', 'TensorFlow', 'scikit-learn', 'OpenCV']
  },
  {
    icon: 'fas fa-code',
    title: 'Programming',
    items: ['Python (Flask, Django)', 'JavaScript (React, ES6+)', 'HTML5 / CSS3', 'GSAP', 'RPG III (AS/400)']
  },
  {
    icon: 'fas fa-chart-column',
    title: 'Data Analytics',
    items: ['Power BI', 'Tableau', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn']
  },
  {
    icon: 'fas fa-database',
    title: 'Databases',
    items: ['MongoDB', 'DB2', 'SQL', 'Big Data']
  },
  {
    icon: 'fas fa-cloud',
    title: 'DevOps & Cloud',
    items: ['Docker', 'Kubernetes', 'Google Cloud (GCP)']
  }
];

const SOFT = [
  { icon: 'fas fa-users', title: 'Team collaboration' },
  { icon: 'fas fa-lightbulb', title: 'Problem solving' },
  { icon: 'fas fa-comments', title: 'Communication' },
  { icon: 'fas fa-list-check', title: 'Project management' },
  { icon: 'fas fa-clock', title: 'Time management' },
  { icon: 'fas fa-shuffle', title: 'Adaptability' }
];

const ROW_A = ['PyTorch', 'TensorFlow', 'OpenCV', 'scikit-learn', 'Gemini', 'LLMs', 'Multi-agent', 'Computer Vision', 'Deep Learning', 'Streamlit'];
const ROW_B = ['Python', 'Flask', 'Django', 'React', 'GSAP', 'Docker', 'Kubernetes', 'GCP', 'MongoDB', 'Power BI', 'Tableau', 'Pandas'];

const MarqueeRow = ({ items, reverse }) => (
  <div className={`lab-marquee ${reverse ? 'is-reverse' : ''}`} aria-hidden="true">
    <div className="lab-marquee-track">
      {[...items, ...items].map((item, i) => (
        <span key={`${item}-${i}`} className="lab-marquee-item">
          <span className="lab-marquee-dot" /> {item}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const { content } = useTheme();
  const ref = useRef(null);
  const ready = useAfterFirstPaint();
  useReveal(ref);

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const loops = gsap.utils.toArray('.lab-marquee').map((row) => {
          const track = row.querySelector('.lab-marquee-track');
          const reverse = row.classList.contains('is-reverse');
          return gsap.fromTo(
            track,
            { xPercent: reverse ? -50 : 0 },
            { xPercent: reverse ? 0 : -50, duration: 38, ease: 'none', repeat: -1 }
          );
        });

        // Scrolling speeds the rows up; they ease back to cruise speed.
        // Set timeScale directly so a wheel gesture does not spawn tweens every event.
        let cruise = 0;
        Observer.create({
          target: window,
          type: 'wheel,touch',
          onChangeY: (self) => {
            const boost = gsap.utils.clamp(1, 2.4, 1 + Math.abs(self.velocityY) / 900);
            loops.forEach((loop) => loop.timeScale(boost));
            clearTimeout(cruise);
            cruise = window.setTimeout(() => {
              loops.forEach((loop) => gsap.to(loop, { timeScale: 1, duration: 0.6, overwrite: 'auto' }));
            }, 140);
          }
        });

        // Pause a row while hovered.
        const handlers = gsap.utils.toArray('.lab-marquee').map((row, i) => {
          const enter = () => gsap.to(loops[i], { timeScale: 0, duration: 0.5, overwrite: true });
          const leave = () => gsap.to(loops[i], { timeScale: 1, duration: 0.5, overwrite: true });
          row.addEventListener('pointerenter', enter);
          row.addEventListener('pointerleave', leave);
          return () => {
            row.removeEventListener('pointerenter', enter);
            row.removeEventListener('pointerleave', leave);
          };
        });
        return () => {
          clearTimeout(cruise);
          handlers.forEach((off) => off());
        };
      });
    },
    { scope: ref, dependencies: [ready] }
  );

  return (
    <section id="skills" className="lab-section" ref={ref}>
      <div className="lab-container">
        <SectionHeading index={2} label="stack" title={content.skillsTitle} />
      </div>

      <div className="lab-marquees">
        <MarqueeRow items={ROW_A} />
        <MarqueeRow items={ROW_B} reverse />
      </div>

      <div className="lab-container">
        <div className="lab-skill-grid" data-stagger>
          {TECHNICAL.map(({ icon, title, items }) => (
            <article key={title} className="lab-tile lab-skill">
              <span className="lab-skill-icon"><i className={icon} aria-hidden="true"></i></span>
              <h3>{title}</h3>
              <ul className="lab-chips">
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>

        <h3 className="lab-subhead lab-mono" data-reveal>{'// soft skills'}</h3>
        <ul className="lab-soft" data-stagger>
          {SOFT.map(({ icon, title }) => (
            <li key={title}>
              <i className={icon} aria-hidden="true"></i> {title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Skills;
