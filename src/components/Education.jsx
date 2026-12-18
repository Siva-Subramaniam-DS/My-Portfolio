import React, { useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useReveal } from '../hooks/useLabMotion';
import SectionHeading from './SectionHeading';

const EDUCATION = [
  {
    icon: 'fas fa-graduation-cap',
    kind: "Master's degree",
    title: 'Artificial Intelligence & Data Science',
    place: 'SRM University, Kattankulathur',
    period: '2023 – 2026',
    text: 'Software engineering with a focus on AI technologies and database management.'
  },
  {
    icon: 'fas fa-graduation-cap',
    kind: "Bachelor's degree",
    title: 'Mechanical Engineering',
    place: 'Loyola Institute of Technology',
    period: '2019 – 2023',
    text: 'Fundamentals of mechanical engineering with a focus on manufacturing processes.'
  },
  {
    icon: 'fas fa-certificate',
    kind: 'Patent',
    title: 'Real-time fire & smoke detection',
    place: 'Machine-learning model',
    period: '2024',
    text: 'Developed a machine-learning model for real-time fire and smoke detection.',
    highlight: true
  }
];

const MORE = [
  { icon: 'fas fa-language', title: 'Languages', items: ['English (fluent)', 'Tamil (fluent)', 'German (basic)'] },
  { icon: 'fas fa-award', title: 'Certifications', items: ['Industry 4.0', 'Analyzing and Visualizing Data with Power BI', 'Tableau Certified'] },
  { icon: 'fas fa-heart', title: 'Interests', items: ['Open-source contributing', 'Music', 'Social volunteering'] },
  { icon: 'fas fa-people-group', title: 'Community', items: ['Leo Club volunteer', 'Event organiser', 'Local developer meetups'] }
];

const Education = () => {
  const { content } = useTheme();
  const ref = useRef(null);
  useReveal(ref);

  return (
    <section id="education" className="lab-section" ref={ref}>
      <div className="lab-container">
        <SectionHeading index={4} label="education" title={content.educationTitle} />

        <div className="lab-edu-grid" data-stagger>
          {EDUCATION.map((item) => (
            <article key={item.kind} className={`lab-tile lab-edu ${item.highlight ? 'is-highlight' : ''}`}>
              <div className="lab-edu-top">
                <span className="lab-skill-icon"><i className={item.icon} aria-hidden="true"></i></span>
                <span className="lab-mono lab-edu-period">{item.period}</span>
              </div>
              <p className="lab-edu-kind lab-mono">{item.kind}</p>
              <h3>{item.title}</h3>
              <p className="lab-edu-place">{item.place}</p>
              <p className="lab-edu-text">{item.text}</p>
            </article>
          ))}
        </div>

        <h3 className="lab-subhead lab-mono" data-reveal>{`// ${content.additionalTitle.toLowerCase()}`}</h3>
        <div className="lab-more-grid" data-stagger>
          {MORE.map(({ icon, title, items }) => (
            <article key={title} className="lab-tile lab-more">
              <h4><i className={icon} aria-hidden="true"></i> {title}</h4>
              <ul>
                {items.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
