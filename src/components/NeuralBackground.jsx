import React, { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../lib/gsap';
import { useTheme } from '../context/ThemeContext';

const LINK_DISTANCE = 120;
const LINK_DISTANCE_SQ = LINK_DISTANCE * LINK_DISTANCE;

/**
 * One fixed <canvas> drawing a slow "neural network": drifting nodes linked
 * when close, gently pulled toward the pointer. Driven by gsap.ticker, paused
 * while the tab is hidden, and drawn once (static) for reduced motion.
 */
const NeuralBackground = () => {
  const canvasRef = useRef(null);
  const { currentTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const styles = getComputedStyle(document.documentElement);
    const nodeColor = styles.getPropertyValue('--lab-node').trim() || '34, 211, 238';
    const linkColor = styles.getPropertyValue('--lab-link').trim() || '139, 92, 246';

    let width = 0;
    let height = 0;
    let nodes = [];
    const pointer = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const widthChanged = window.innerWidth !== width;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!widthChanged) {
        if (reduced) draw();
        return;
      }
      const count = Math.min(finePointer ? 36 : 18, Math.round((width * height) / 42000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        r: Math.random() * 1.4 + 0.8
      }));
      if (reduced) draw();
    };

    let frame = 0;
    const draw = () => {
      // 30fps is enough for a slow background and leaves the other frames for scrolling.
      frame += 1;
      if (!reduced && frame % 2) return;
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 0.7;
      ctx.fillStyle = `rgba(${nodeColor}, 0.75)`;
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (!reduced) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - a.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 40000) {
            a.vx += dx * 0.00002;
            a.vy += dy * 0.00002;
          }
          a.vx *= 0.995;
          a.vy *= 0.995;
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < -20) a.x = width + 20;
          if (a.x > width + 20) a.x = -20;
          if (a.y < -20) a.y = height + 20;
          if (a.y > height + 20) a.y = -20;
        }
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < LINK_DISTANCE_SQ) {
            const dist = Math.sqrt(distSq);
            ctx.strokeStyle = `rgba(${linkColor}, ${(1 - dist / LINK_DISTANCE) * 0.35})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onPointer = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const onVisibility = () => {
      if (reduced) return;
      if (document.hidden) gsap.ticker.remove(draw);
      else gsap.ticker.add(draw);
    };

    // The canvas fights ScrollSmoother for the main thread. Pause it while the page moves.
    let pausedForScroll = false;
    const onScrollFlag = () => {
      if (reduced) return;
      const scrolling = document.documentElement.classList.contains('is-scrolling');
      if (scrolling === pausedForScroll) return;
      pausedForScroll = scrolling;
      if (scrolling) gsap.ticker.remove(draw);
      else if (!document.hidden) gsap.ticker.add(draw);
    };
    const scrollObserver = new MutationObserver(onScrollFlag);
    scrollObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    resize();
    window.addEventListener('resize', resize);
    if (reduced) {
      draw();
    } else {
      gsap.ticker.add(draw);
      if (finePointer) window.addEventListener('pointermove', onPointer, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
    }

    return () => {
      scrollObserver.disconnect();
      gsap.ticker.remove(draw);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [currentTheme]);

  return (
    <div className="lab-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} />
      <div className="lab-glow lab-glow-a" />
      <div className="lab-glow lab-glow-b" />
      <div className="lab-grid" />
    </div>
  );
};

export default NeuralBackground;
