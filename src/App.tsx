import { useCallback, useEffect, useRef, useState } from 'react';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Navbar } from './components/Navbar';
import { OverviewSection } from './components/OverviewSection';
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
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectSection={handleSelectSection}
      />
      <main className="mx-auto max-w-[1040px] px-6">
        <OverviewSection />
        <ProjectsSection />
        <ExperienceSection />
        <CertificationsSection />
        <ContactSection />
      </main>
    </div>
  );
}
