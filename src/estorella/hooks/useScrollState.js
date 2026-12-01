import { useEffect, useState } from 'react';

const SECTION_IDS = [
  'hero',
  'our-story',
  'design-vision',
  'creative-direction',
  'our-journey',
  'our-reach',
  'preferences',
  'contact',
];

export function useScrollState() {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    let frameId = null;

    const updateScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 48);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      setProgress(pct);

      // Determine active section
      const viewportOffset = window.innerHeight * 0.35;
      let current = 'hero';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= viewportOffset) {
            current = id;
          }
        }
      }
      setActiveSection(current);
      frameId = null;
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return { scrolled, progress, activeSection };
}
