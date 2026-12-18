import { lazy, Suspense } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import SmoothScroll from './components/SmoothScroll';
import NeuralBackground from './components/NeuralBackground';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import ErrorBoundary from './components/ErrorBoundary';

// Blog carries the photo galleries; load it after the first paint.
const Blog = lazy(() => import('./components/Blog'));

// If the Blog chunk fails to download (offline, or a stale tab after a
// redeploy), skip that section instead of blanking the whole page.
const SkipSection = () => null;

function App() {
  return (
    <ThemeProvider>
      <a className="lab-skip" href="#about">Skip to content</a>
      <NeuralBackground />
      <SmoothScroll
        fixed={
          <>
            <Navbar />
            <CustomCursor />
            <ScrollToTop />
          </>
        }
      >
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Projects />
          <ErrorBoundary fallback={SkipSection}>
            <Suspense fallback={<div className="section-placeholder" aria-hidden="true" />}>
              <Blog />
            </Suspense>
          </ErrorBoundary>
          <Contact />
        </main>
        <Footer />
      </SmoothScroll>
    </ThemeProvider>
  );
}

export default App;
