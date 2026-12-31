import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Navbar } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
import { PersonalBuildsSection } from './components/PersonalBuildsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { portfolio } from './data/portfolio';
import { useTheme } from './hooks/useTheme';

function fragmentSection(): string | null {
  const id = window.location.hash.slice(1);
  return portfolio.nav.some(item => item.id === id) ? id : null;
}

// Native fragment jumps near the bottom can share a clamped scroll offset.
// Keep the explicit destination only while its actual anchor position matches;
// after scrolling away, the normal geometry-based indicator takes over.
function anchorScrollY(section: HTMLElement): number {
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  return Math.max(0, Math.min(maxScroll, section.getBoundingClientRect().top + window.scrollY - padding));
}

type FragmentSelection = { id: string; pending: boolean };

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const initialFragment = fragmentSection();
  const [activeSection, setActiveSection] = useState<string>(initialFragment ?? portfolio.nav[0].id);
  const fragmentRef = useRef<FragmentSelection | null>(initialFragment ? { id: initialFragment, pending: true } : null);
  const handleSelectSection = useCallback((id: string) => {
    fragmentRef.current = { id, pending: true };
    setActiveSection(id);
  }, []);

  useLayoutEffect(() => {
    const id = fragmentSection();
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
    // The static HTML does not contain the target until React mounts. Open
    // the named section on a fresh URL or reload; leave back/forward history
    // restoration to the browser, including a previously scrolled position.
    if (id && (navigation?.type === 'navigate' || navigation?.type === 'reload')) {
      document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const sections = portfolio.nav.map(({ id }) => document.getElementById(id)).filter((section) => section !== null);
      const fragment = fragmentRef.current;
      if (fragment) {
        const target = sections.find(section => section.id === fragment.id);
        if (target && Math.abs(anchorScrollY(target) - window.scrollY) <= 2) {
          fragment.pending = false;
          setActiveSection(fragment.id);
          return;
        }
        // Direct loads/history restoration may complete after the first frame.
        if (fragment.pending) {
          fragment.pending = false;
          schedule();
          return;
        }
        fragmentRef.current = null;
      }
      const marker = (document.querySelector('header')?.getBoundingClientRect().bottom ?? 68) + 48;
      const visible = sections.filter((section) => section.getBoundingClientRect().top <= marker);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActiveSection(atBottom ? 'contact' : (visible.at(-1)?.id ?? 'overview'));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const syncFragment = () => {
      const id = fragmentSection();
      fragmentRef.current = id ? { id, pending: true } : null;
      schedule();
    };
    window.addEventListener('hashchange', syncFragment);
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', syncFragment);
    };
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} onSelectSection={handleSelectSection} />
      <main id="main-content" tabIndex={-1} className="page-shell">
        <OverviewSection /><ProjectsSection /><ExperienceSection />
        <CertificationsSection /><PersonalBuildsSection /><ContactSection />
      </main>
      <footer className="site-footer page-shell">{portfolio.footer.copyright}</footer>
    </>
  );
}
