import React, { createContext, useContext, useLayoutEffect, useState } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Colours live in src/styles/lab.css under [data-theme="dark"|"light"].
const content = {
  heroTitle: 'Siva Subramaniam R',
  heroSubtitle: 'I build computer-vision, multi-agent, and ML systems that leave the lab and run in production.',
  aboutTitle: 'About',
  skillsTitle: 'Skills',
  experienceTitle: 'Experience',
  educationTitle: 'Education',
  projectsTitle: 'Projects',
  additionalTitle: 'More about me',
  summaryTitle: 'Summary',
  blogTitle: 'Blog & Events',
  contactTitle: 'Contact',
  footerTagline: 'AI & ML Engineer'
};

const STORAGE_KEY = 'portfolio-theme';

const readInitialTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // storage blocked: fall through to the default
  }
  return 'dark';
};

export const ThemeProvider = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState(readInitialTheme);

  // Layout effect so the attribute is set before the first paint.
  useLayoutEffect(() => {
    document.documentElement.setAttribute('data-theme', currentTheme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', currentTheme === 'dark' ? '#05070d' : '#f5f7fb');
    try {
      localStorage.setItem(STORAGE_KEY, currentTheme);
    } catch {
      // ignore
    }
  }, [currentTheme]);

  const toggleTheme = () => setCurrentTheme((theme) => (theme === 'dark' ? 'light' : 'dark'));

  const value = {
    currentTheme,
    isDark: currentTheme === 'dark',
    toggleTheme,
    content
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
