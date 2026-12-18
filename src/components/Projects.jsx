import React, { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gsap, useGSAP, Flip, ScrollTrigger, ScrollSmoother, MOTION_OK, FINE_POINTER, prefersReducedMotion } from '../lib/gsap';
import { useReveal } from '../hooks/useLabMotion';
import SectionHeading from './SectionHeading';
import faceRecognitionImage from '../assets/Intelligent Face Recognition.webp';
import faceRegisteredImage from '../assets/Face Registered.webp';
import faceDetectingImage from '../assets/Face Detecting.webp';
import staticPageImage from '../assets/Static Page.webp';
import trainingHistoryImage from '../assets/training_history.webp';
import registeredCompletedImage from '../assets/Registered Completed.webp';
import loanBankImage from '../assets/Loan Bank.webp';
import loanBank1Image from '../assets/Loan Bank1.webp';
import loanBank2Image from '../assets/Loan Bank2.webp';
import bezalelInteriorsImage from '../assets/bezalel-interiors.webp';
import bezalelInteriors1Image from '../assets/bezalel-interiors1.webp';
import bezalelInteriors2Image from '../assets/bezalel-interiors2.webp';
import solarImage from '../assets/Solar.webp';
import appStoreImage from '../assets/app store.webp';
import rajaRanjiVideo from '../assets/RajaRanj.mp4';
import rajaRanjiPoster from '../assets/Raja Ranji Poster.webp';
import geoGreen1 from '../assets/GeoGreenAi/Screenshot 2026-03-02 070745.webp';
import geoGreen2 from '../assets/GeoGreenAi/Screenshot 2026-03-02 070755.webp';
import geoGreen3 from '../assets/GeoGreenAi/Screenshot 2026-03-02 070812.webp';
import geoGreen4 from '../assets/GeoGreenAi/Screenshot 2026-03-02 070823.webp';
import geoGreen5 from '../assets/GeoGreenAi/Screenshot 2026-03-02 070840.webp';
import geoGreen6 from '../assets/GeoGreenAi/Screenshot 2026-03-02 070858.webp';
import geoGreen7 from '../assets/GeoGreenAi/Screenshot 2026-03-02 070914.webp';
import geoGreen8 from '../assets/GeoGreenAi/Screenshot 2026-03-02 071104.webp';
import botImage from '../assets/Bot.webp';
import finCouncilImage from '../assets/fincouncil-ai.webp';
import aiDebateCoachImage from '../assets/ai-debate-coach.webp';
import devKnowledgeAssistantImage from '../assets/developer-knowledge-assistant.webp';
import activeaImage from '../assets/activea-session-planner.webp';
import fireGuardImage from '../assets/fireguard-iot.webp';
import cityscapesImage from '../assets/cityscapes-segmentation.webp';
import handSignImage from '../assets/hand-sign-model.webp';
import spotifyGestureImage from '../assets/hand-gesture-spotify-control.webp';
import fixedDepositImage from '../assets/fixed-deposit-insights.webp';
import kaggricultureImage from '../assets/kaggriculture.webp';
import { useTheme } from '../context/ThemeContext';

const GITHUB = 'https://github.com/Siva-Subramaniam-DS';

// Cover gradient per project tone: [dark corner, light corner].
const TONES = {
  finance: ['#0b2545', '#1d8a99'],
  debate: ['#2a1260', '#8b5cf6'],
  docs: ['#0f2d5c', '#3b82f6'],
  fitness: ['#5a1d06', '#f97316'],
  fire: ['#4a0d0d', '#ef4444'],
  vision: ['#062f3f', '#06b6d4'],
  gesture: ['#3b0a4f', '#d946ef'],
  music: ['#05301a', '#22c55e'],
  agri: ['#1f3a0a', '#84cc16'],
  bot: ['#1e1b5c', '#6366f1'],
  earth: ['#043d2e', '#10b981'],
  game: ['#4a2a03', '#eab308'],
  face: ['#0c2a5a', '#0ea5e9'],
  bank: ['#1e1f3d', '#64748b'],
  interior: ['#3d2510', '#c08a52'],
  solar: ['#4a2604', '#f59e0b'],
  apps: ['#4c0a2e', '#ec4899'],
  robot: ['#062033', '#38bdf8']
};

const one = (name, image) => [{ name, image }];

const projects = [
  {
    featured: true,
    category: 'ai',
    tone: 'finance',
    icon: 'fas fa-scale-balanced',
    kicker: 'Multi-agent · Gemini',
    title: 'FinCouncil AI',
    description: 'A committee of AI agents that reviews a retail asset, models risk, and explains the decision.',
    tags: ['TypeScript', 'Gemini', 'Multi-agent'],
    images: one('Dashboard', finCouncilImage),
    codeLink: `${GITHUB}/fincouncil-ai`
  },
  {
    featured: true,
    category: 'ai',
    tone: 'debate',
    icon: 'fas fa-comments',
    kicker: 'Reasoning · Gemini',
    title: 'AI Debate Coach',
    description: 'Builds structured pro and con arguments, flags weak logic, and spars with you on a topic.',
    tags: ['TypeScript', 'Gemini', 'Reasoning'],
    images: one('Preview', aiDebateCoachImage),
    codeLink: `${GITHUB}/AI-Debate-Coach`
  },
  {
    featured: true,
    category: 'ai',
    tone: 'docs',
    icon: 'fas fa-book-open',
    kicker: 'Grounded assistant',
    title: 'Developer Knowledge Assistant',
    description: 'A Streamlit assistant that answers from official Google Cloud, Firebase, Android, and Maps docs.',
    tags: ['Python', 'Gemini', 'Streamlit'],
    images: one('Preview', devKnowledgeAssistantImage),
    codeLink: `${GITHUB}/grounded-developer-assistant`
  },
  {
    featured: true,
    category: 'ai',
    tone: 'fitness',
    icon: 'fas fa-dumbbell',
    kicker: 'Genetic algorithm',
    title: 'ACTIVEA Session Planner',
    description: 'Plans an exercise session by searching workout combinations with a genetic algorithm.',
    tags: ['Python', 'Optimization', 'Fitness'],
    images: one('Preview', activeaImage),
    codeLink: `${GITHUB}/ACTIVEA-project`
  },
  {
    featured: true,
    category: 'ai',
    tone: 'fire',
    icon: 'fas fa-fire',
    kicker: 'Patent · Computer vision',
    title: 'FireGuard IoT',
    description: 'IoT and computer vision for real-time fire and smoke detection, from the 2024 patent work.',
    tags: ['Python', 'Computer Vision', 'IoT'],
    images: one('Preview', fireGuardImage),
    codeLink: `${GITHUB}/FireGuard-IoT-System`
  },
  {
    featured: true,
    category: 'ai',
    tone: 'vision',
    icon: 'fas fa-city',
    kicker: 'Segmentation',
    title: 'Cityscapes Segmentation',
    description: 'A semantic segmentation pipeline trained on the Cityscapes street-scene dataset.',
    tags: ['Python', 'Computer Vision', 'Segmentation'],
    images: one('Preview', cityscapesImage),
    codeLink: `${GITHUB}/Cityscapes-Image-Segmentation-Pipeline`
  },
  {
    category: 'ai',
    tone: 'robot',
    icon: 'fas fa-robot',
    kicker: 'Webots · Autonomy',
    title: 'Robotics and Autonomous Systems',
    description: 'Webots missions for a JetBot and a UR5e arm: obstacle avoidance, A* planning, and finding, grasping, and crating cubes.',
    tags: ['Python', 'Webots', 'Robotics'],
    codeLink: `${GITHUB}/Robotics-and-Autonomous-Systems`
  },
  {
    category: 'ai',
    tone: 'earth',
    icon: 'fas fa-earth-asia',
    kicker: 'Satellite imagery',
    title: 'GeoGreenAI',
    description: 'Reads satellite imagery for green cover, urban density, and air quality.',
    tags: ['AI', 'Satellite', 'Analytics'],
    images: [
      { name: 'Dashboard', image: geoGreen1 },
      { name: 'Coverage view', image: geoGreen2 },
      { name: 'Density view', image: geoGreen3 },
      { name: 'Air quality', image: geoGreen4 },
      { name: 'Region compare', image: geoGreen5 },
      { name: 'Trend view', image: geoGreen6 },
      { name: 'Report', image: geoGreen7 },
      { name: 'Export', image: geoGreen8 }
    ],
    codeLink: 'protected'
  },
  {
    category: 'ai',
    tone: 'face',
    icon: 'fas fa-user-check',
    kicker: 'Face recognition',
    title: 'Intelligent Face Recognition',
    description: 'Real-time face detection, recognition, and enrollment, with a training-history view.',
    tags: ['Python', 'OpenCV', 'TensorFlow'],
    images: [
      { name: 'Main interface', image: faceRecognitionImage },
      { name: 'Face registration', image: faceRegisteredImage },
      { name: 'Face detection', image: faceDetectingImage },
      { name: 'Static page', image: staticPageImage },
      { name: 'Training history', image: trainingHistoryImage },
      { name: 'Registration complete', image: registeredCompletedImage }
    ],
    codeLink: `${GITHUB}/intelligent-face-recognition`
  },
  {
    category: 'ai',
    tone: 'gesture',
    icon: 'fas fa-hand',
    kicker: 'Computer vision',
    title: 'Hand Sign Model',
    description: 'A vision model that classifies hand signs from camera frames.',
    tags: ['Python', 'OpenCV', 'Deep Learning'],
    images: one('Preview', handSignImage),
    codeLink: `${GITHUB}/Hand_Sign_Model`
  },
  {
    category: 'ai',
    tone: 'music',
    icon: 'fab fa-spotify',
    kicker: 'Gesture control',
    title: 'Hand Gesture Spotify Control',
    description: 'Controls Spotify playback with recognized hand gestures.',
    tags: ['Python', 'OpenCV', 'Spotify'],
    images: one('Preview', spotifyGestureImage),
    codeLink: `${GITHUB}/Hand-Gesture-Spotify-Control`
  },
  {
    category: 'ai',
    tone: 'finance',
    icon: 'fas fa-piggy-bank',
    kicker: 'LLM analytics',
    title: 'Fixed Deposit Insights',
    description: 'Uses an LLM to read fixed-deposit data and surface the patterns in it.',
    tags: ['Python', 'LLM', 'Finance'],
    images: one('Preview', fixedDepositImage),
    codeLink: `${GITHUB}/Fixed-Deposit-Insights-Analysis-LLM`
  },
  {
    category: 'ai',
    tone: 'agri',
    icon: 'fas fa-seedling',
    kicker: 'AgriTech',
    title: 'Kaggriculture',
    description: 'Agricultural analytics work connected to the rover field tests.',
    tags: ['Python', 'AgriTech', 'Analytics'],
    images: one('Preview', kaggricultureImage),
    codeLink: `${GITHUB}/Kaggriculture-project`
  },
  {
    category: 'ai',
    tone: 'bank',
    icon: 'fas fa-building-columns',
    kicker: 'Machine learning',
    title: 'Loan Approval Prediction',
    description: 'Predicts loan approval from financial and personal factors, with a Streamlit interface.',
    tags: ['Python', 'Streamlit', 'ML'],
    images: [
      { name: 'Loan form', image: loanBankImage },
      { name: 'Prediction result', image: loanBank1Image },
      { name: 'Applicant details', image: loanBank2Image }
    ],
    codeLink: `${GITHUB}/Loan-Approval`
  },
  {
    category: 'ai',
    tone: 'apps',
    icon: 'fas fa-mobile-screen',
    kicker: 'Review analytics',
    title: 'App Store Analysis',
    description: 'Explores Google Play and App Store ratings and reviews, stored in MongoDB.',
    tags: ['Python', 'MongoDB', 'Streamlit'],
    liveLink: 'https://ds-app-sentiment.streamlit.app/',
    images: one('Dashboard', appStoreImage),
    codeLink: `${GITHUB}/DS-App`
  },
  {
    category: 'web',
    tone: 'bot',
    icon: 'fab fa-discord',
    kicker: 'Automation',
    title: 'Discord Automation Bot',
    description: 'Scheduled notifications, content generation, and multi-tool workflows for Discord servers.',
    tags: ['Python', 'Discord', 'Automation'],
    demoLink: 'https://discord.com/users/1513375315181699213',
    demoIcon: 'fab fa-discord',
    demoLabel: 'Discord',
    images: one('Bot', botImage),
    codeLink: 'protected'
  },
  {
    category: 'web',
    tone: 'game',
    icon: 'fas fa-chess-board',
    kicker: 'Board game',
    title: 'Raja Ranji',
    description: 'A web version of the traditional South Indian board game, with responsive play.',
    tags: ['React', 'JavaScript', 'CSS'],
    videoSrc: rajaRanjiVideo,
    videoPoster: rajaRanjiPoster,
    codeLink: 'protected'
  },
  {
    category: 'design',
    tone: 'interior',
    icon: 'fas fa-couch',
    kicker: 'Client website',
    title: 'Bezalel Interiors',
    description: 'A responsive site for a high-end interior studio, with fluid page transitions.',
    tags: ['React', 'CSS3', 'GSAP'],
    liveLink: 'https://bezalelinterior.com/#home',
    images: [
      { name: 'Home', image: bezalelInteriorsImage },
      { name: 'Portfolio', image: bezalelInteriors1Image },
      { name: 'Services', image: bezalelInteriors2Image }
    ],
    codeLink: 'protected'
  },
  {
    category: 'design',
    tone: 'solar',
    icon: 'fas fa-solar-panel',
    kicker: 'Client dashboard',
    title: 'Solar Energy Dashboard',
    description: 'A live dashboard for solar generation, panel efficiency, and energy use at Konsun Energy.',
    tags: ['React', 'JavaScript', 'CSS'],
    liveLink: 'http://konsunenergy.in',
    images: one('Dashboard', solarImage),
    codeLink: 'protected'
  }
];

const filters = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI' },
  { id: 'web', label: 'Web' },
  { id: 'design', label: 'Design' }
];

// Lightweight inline SVG cover: no image download, same look on every card.
const ProjectCover = ({ tone, icon, kicker, featured }) => {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const [from, to] = TONES[tone] || TONES.docs;

  return (
    <div className="pc-cover">
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={`g${id}`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor={from} />
            <stop offset="1" stopColor={to} />
          </linearGradient>
          <pattern id={`d${id}`} width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.1" fill="#fff" fillOpacity="0.16" />
          </pattern>
        </defs>
        <rect width="320" height="180" fill={`url(#g${id})`} />
        <rect x="150" width="170" height="180" fill={`url(#d${id})`} />
        <circle cx="275" cy="28" r="88" fill="#fff" fillOpacity="0.08" />
        <circle cx="288" cy="150" r="46" fill="none" stroke="#fff" strokeOpacity="0.18" strokeWidth="1.5" />
        <circle cx="288" cy="150" r="24" fill="none" stroke="#fff" strokeOpacity="0.12" strokeWidth="1.5" />
        <path d="M0 140 C 70 112, 150 170, 320 124 L320 180 L0 180 Z" fill="#000" fillOpacity="0.18" />
      </svg>
      {featured && <span className="pc-featured">Featured</span>}
      <span className="pc-icon"><i className={icon} aria-hidden="true"></i></span>
      <span className="pc-kicker">{kicker}</span>
    </div>
  );
};

const Projects = () => {
  const { content } = useTheme();
  const [activeFilter, setActiveFilter] = useState('all');
  const [viewer, setViewer] = useState(null);
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const flipState = useRef(null);
  useReveal(sectionRef);

  const step = (delta) => setViewer((current) => ({
    ...current,
    index: (current.index + delta + current.images.length) % current.images.length
  }));

  useEffect(() => {
    if (!viewer) return undefined;

    const onKey = (event) => {
      if (event.key === 'Escape') setViewer(null);
      if (viewer.type !== 'gallery' || viewer.images.length < 2) return;
      if (event.key === 'ArrowLeft') step(-1);
      if (event.key === 'ArrowRight') step(1);
    };

    // Freeze page scrolling (smooth or native) while the viewer is open.
    const smoother = ScrollSmoother.get();
    smoother?.paused(true);
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      smoother?.paused(false);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [viewer]);

  // Filter change: record card positions, re-render, then animate the difference (Flip).
  const changeFilter = (id) => {
    if (id === activeFilter) return;
    if (!prefersReducedMotion()) {
      flipState.current = Flip.getState(gridRef.current.querySelectorAll('.pc-card'));
    }
    setActiveFilter(id);
  };

  useGSAP(
    () => {
      const state = flipState.current;
      if (!state) return;
      flipState.current = null;
      Flip.from(state, {
        duration: 0.7,
        ease: 'power3.inOut',
        absolute: true,
        stagger: 0.02,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, scale: 0.85 }, { autoAlpha: 1, scale: 1, duration: 0.5, delay: 0.25 }),
        onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.85, duration: 0.35 }),
        onComplete: () => ScrollTrigger.refresh()
      });
    },
    { dependencies: [activeFilter], scope: gridRef }
  );

  // 3D tilt + cursor spotlight on cards (desktop only).
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        const grid = gridRef.current;
        const tilt = new WeakMap();
        const motion = (card) => {
          let channels = tilt.get(card);
          if (!channels) {
            gsap.set(card, { transformPerspective: 900 });
            channels = {
              rotationX: gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power2.out' }),
              rotationY: gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power2.out' }),
              y: gsap.quickTo(card, 'y', { duration: 0.4, ease: 'power2.out' })
            };
            tilt.set(card, channels);
          }
          return channels;
        };
        const move = (event) => {
          const card = event.target.closest('.pc-card');
          if (!card) return;
          const rect = card.getBoundingClientRect();
          const px = (event.clientX - rect.left) / rect.width;
          const py = (event.clientY - rect.top) / rect.height;
          card.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
          const channels = motion(card);
          channels.rotationY((px - 0.5) * 9);
          channels.rotationX((0.5 - py) * 9);
          channels.y(-6);
        };
        const out = (event) => {
          const card = event.target.closest('.pc-card');
          if (!card || card.contains(event.relatedTarget)) return;
          const channels = motion(card);
          channels.rotationX(0);
          channels.rotationY(0);
          channels.y(0);
        };
        grid.addEventListener('pointermove', move);
        grid.addEventListener('pointerout', out);
        return () => {
          grid.removeEventListener('pointermove', move);
          grid.removeEventListener('pointerout', out);
        };
      });
    },
    { scope: gridRef }
  );

  const visible = (project) => activeFilter === 'all' || project.category === activeFilter;

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) setViewer(null);
  };

  return (
    <section id="projects" className="lab-section" ref={sectionRef}>
      <div className="lab-container">
        <SectionHeading
          index={5}
          label="projects"
          title={content.projectsTitle}
          intro="Multi-agent AI, computer vision, and client web work. Open a card's preview for screenshots."
        />
        <div className="lab-segment" role="group" aria-label="Filter projects" data-reveal>
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={activeFilter === filter.id ? 'is-active' : ''}
              aria-pressed={activeFilter === filter.id}
              onClick={() => changeFilter(filter.id)}
            >
              {filter.label}
              <span className="lab-segment-count">
                {filter.id === 'all' ? projects.length : projects.filter((p) => p.category === filter.id).length}
              </span>
            </button>
          ))}
        </div>

        <div className="pc-grid" ref={gridRef} data-stagger>
          {projects.map((project) => (
            <article key={project.title} className={`pc-card ${visible(project) ? '' : 'is-hidden'}`} data-flip-id={project.title}>
              <span className="pc-spotlight" aria-hidden="true" />
              <ProjectCover {...project} />
              <div className="pc-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="pc-tags" aria-label="Technologies">
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <div className="pc-actions">
                  {project.liveLink && (
                    <a href={project.liveLink} className="pc-btn primary" target="_blank" rel="noopener noreferrer">
                      <i className="fas fa-arrow-up-right-from-square" aria-hidden="true"></i> Live
                    </a>
                  )}
                  {project.demoLink && (
                    <a href={project.demoLink} className="pc-btn primary" target="_blank" rel="noopener noreferrer">
                      <i className={project.demoIcon || 'fas fa-eye'} aria-hidden="true"></i> {project.demoLabel || 'Demo'}
                    </a>
                  )}
                  {project.videoSrc && (
                    <button
                      type="button"
                      className="pc-btn primary"
                      onClick={() => setViewer({ type: 'video', title: project.title, src: project.videoSrc, poster: project.videoPoster })}
                    >
                      <i className="fas fa-play" aria-hidden="true"></i> Watch
                    </button>
                  )}
                  {project.images && (
                    <button
                      type="button"
                      className="pc-btn"
                      onClick={() => setViewer({ type: 'gallery', title: project.title, images: project.images, index: 0 })}
                    >
                      <i className="fas fa-images" aria-hidden="true"></i> Preview
                    </button>
                  )}
                  {project.codeLink === 'protected' ? (
                    <button
                      type="button"
                      className="pc-btn ghost icon-only"
                      title="Source code is private"
                      aria-label="Source code is private"
                      onClick={() => setViewer({ type: 'protected' })}
                    >
                      <i className="fas fa-lock" aria-hidden="true"></i>
                    </button>
                  ) : (
                    <a href={project.codeLink} className="pc-btn ghost" target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-github" aria-hidden="true"></i> Code
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {viewer?.type === 'gallery' && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${viewer.title} preview`} onClick={closeOnBackdrop}>
          <div className="lightbox-panel">
            <button type="button" className="lightbox-close" onClick={() => setViewer(null)}>
              Close
            </button>
            <div className="lightbox-frame">
              {viewer.images.length > 1 && (
                <button type="button" className="lightbox-nav prev" aria-label="Previous image" onClick={() => step(-1)}>
                  <i className="fas fa-chevron-left" aria-hidden="true"></i>
                </button>
              )}
              <img src={viewer.images[viewer.index].image} alt={`${viewer.title}: ${viewer.images[viewer.index].name}`} decoding="async" />
              {viewer.images.length > 1 && (
                <button type="button" className="lightbox-nav next" aria-label="Next image" onClick={() => step(1)}>
                  <i className="fas fa-chevron-right" aria-hidden="true"></i>
                </button>
              )}
            </div>
            <div className="lightbox-meta">
              <h3>{viewer.title}</h3>
              <p>
                {viewer.images[viewer.index].name}
                {viewer.images.length > 1 && ` · ${viewer.index + 1} of ${viewer.images.length}`}
              </p>
              {viewer.images.length > 1 && (
                <div className="lightbox-thumbs">
                  {viewer.images.map((image, index) => (
                    <button
                      key={image.name}
                      type="button"
                      aria-label={`Show ${image.name}`}
                      className={index === viewer.index ? 'active' : ''}
                      onClick={() => setViewer((current) => ({ ...current, index }))}
                    >
                      <img src={image.image} alt="" loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}

      {viewer?.type === 'video' && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${viewer.title} demo`} onClick={closeOnBackdrop}>
          <div className="lightbox-panel">
            <button type="button" className="lightbox-close" onClick={() => setViewer(null)}>
              Close
            </button>
            <video className="lightbox-video" controls autoPlay preload="metadata" poster={viewer.poster} src={viewer.src}>
              Your browser does not support the video tag.
            </video>
            <div className="lightbox-meta">
              <h3>{viewer.title}</h3>
              <p>Press Esc to close</p>
            </div>
          </div>
        </div>,
        document.body
      )}

      {viewer?.type === 'protected' && createPortal(
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Private source code" onClick={closeOnBackdrop}>
          <div className="protected-card">
            <div className="protected-icon" aria-hidden="true"><i className="fas fa-lock"></i></div>
            <h2>Source code is private</h2>
            <p>
              This project was built for a client or contains work that is not public.
              The live site and preview images are the shareable parts.
            </p>
            <p>For a walkthrough or collaboration, use the contact section.</p>
            <button type="button" className="pc-btn primary" onClick={() => setViewer(null)}>
              Close
            </button>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default Projects;
