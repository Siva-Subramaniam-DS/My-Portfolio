import React, { useRef } from 'react';
import { gsap, useGSAP, MOTION_OK } from '../lib/gsap';
import { useTheme } from '../context/ThemeContext';
import { useAfterFirstPaint } from '../hooks/useLabMotion';
import SectionHeading from './SectionHeading';
import innova8sLogo from '../assets/innova8s_logo.png';
import inodesysLogo from '../assets/inodesys_logo.png';

const ROLES = [
  {
    logo: innova8sLogo,
    company: 'Innova8s Pte Ltd',
    title: 'AI-ML Consultant',
    period: 'Jul 2025 – Present',
    meta: 'Full-time · Chennai, India · On-site',
    current: true,
    points: [
      'Build computer vision, machine learning, and AI automation systems for business clients, from research through to production deployment.',
      'Ship models that scale reliably outside the lab, using PyTorch, TensorFlow, Docker, Kubernetes, and Google Cloud.',
      'Turn client ideas into working tools: process automation, decision support, and insight from data.'
    ],
    tags: ['Computer Vision', 'Machine Learning', 'PyTorch', 'TensorFlow', 'Docker', 'Kubernetes', 'Google Cloud']
  },
  {
    logo: inodesysLogo,
    company: 'Inodesys Technologies',
    title: 'AS/400 Programmer',
    period: 'Mar 2024 – Apr 2025 · 1 yr 2 mos',
    meta: 'Full-time · Manufacturing domain (JD Edwards)',
    points: [
      'Analysed and troubleshot RPG III programs to keep JD Edwards manufacturing systems reliable and fast.',
      'Handled administrative and operational support tasks for the client system.'
    ],
    tags: ['AS/400', 'RPG III', 'DB2', 'JD Edwards']
  }
];

const Experience = () => {
  const { content } = useTheme();
  const ref = useRef(null);
  const ready = useAfterFirstPaint();

  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        // The rail fills as you scroll through the section.
        gsap.from('.lab-rail-fill', {
          scaleY: 0,
          transformOrigin: 'top center',
          ease: 'none',
          scrollTrigger: { trigger: '.lab-timeline', start: 'top 70%', end: 'bottom 60%', scrub: 0.6 }
        });

        gsap.utils.toArray('.lab-role').forEach((role) => {
          const tl = gsap.timeline({ scrollTrigger: { trigger: role, start: 'top 82%', once: true } });
          tl.from(role.querySelector('.lab-role-node'), { scale: 0, duration: 0.5, ease: 'back.out(3)' })
            .from(role.querySelector('.lab-role-card'), { x: 50, autoAlpha: 0, duration: 0.9 }, '-=0.25')
            .from(role.querySelectorAll('.lab-chips li'), { y: 10, autoAlpha: 0, stagger: 0.04, duration: 0.4 }, '-=0.4');
        });
      });
    },
    { scope: ref, dependencies: [ready] }
  );

  return (
    <section id="experience" className="lab-section" ref={ref}>
      <div className="lab-container">
        <SectionHeading index={3} label="experience" title={content.experienceTitle} />

        <div className="lab-timeline">
          <span className="lab-rail" aria-hidden="true"><span className="lab-rail-fill" /></span>
          <ol className="lab-roles">
          {ROLES.map((role) => (
            <li key={role.company} className="lab-role">
              <span className={`lab-role-node ${role.current ? 'is-current' : ''}`} aria-hidden="true" />
              <article className="lab-tile lab-role-card">
                <header className="lab-role-head">
                  <img src={role.logo} alt={`${role.company} logo`} width="44" height="44" loading="lazy" />
                  <div>
                    <h3>{role.title}</h3>
                    <p className="lab-role-company">{role.company}</p>
                  </div>
                  <span className="lab-role-period lab-mono">{role.period}</span>
                </header>
                <p className="lab-role-meta">
                  <i className="fas fa-location-dot" aria-hidden="true"></i> {role.meta}
                </p>
                <ul className="lab-role-points">
                  {role.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <ul className="lab-chips">
                  {role.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            </li>
          ))}
          </ol>
        </div>
      </div>
    </section>
  );
};

export default Experience;
