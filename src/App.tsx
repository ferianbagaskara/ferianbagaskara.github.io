import { useCallback, useEffect, useRef, useState } from 'react';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Navbar } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
import { PersonalBuildsSection } from './components/PersonalBuildsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { portfolio } from './data/portfolio';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>(
    portfolio.nav[0].id
  );
  const manualNavLockUntilRef = useRef<number>(0);

  const handleSelectSection = useCallback((id: string) => {
    setActiveSection(id);
    manualNavLockUntilRef.current = Date.now() + 800;
  }, []);

  useEffect(() => {
    const sections = portfolio.nav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < manualNavLockUntilRef.current) {
          return;
        }

        if (window.scrollY < 40) {
          setActiveSection('overview');
          return;
        }

        if (
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 24
        ) {
          setActiveSection('contact');
          return;
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top
          );

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => observer.observe(section));

    const handleScroll = () => {
      if (Date.now() < manualNavLockUntilRef.current) {
        return;
      }

      if (window.scrollY < 40) {
        setActiveSection('overview');
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveSection('contact');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:bg-canvas focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-accent"
      >
        Skip to content
      </a>
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectSection={handleSelectSection}
      />
      <main id="main-content" className="mx-auto max-w-[900px] px-4 sm:px-6">
        <OverviewSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <PersonalBuildsSection />
        <ContactSection />
      </main>
    </div>
  );
}
