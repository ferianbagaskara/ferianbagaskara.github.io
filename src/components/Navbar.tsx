import { ChevronDown, Moon, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { portfolio } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
  onSelectSection: (id: string) => void;
}

export function Navbar({
  activeSection,
  theme,
  onToggleTheme,
  onSelectSection,
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const handleNavSelect = (id: string) => {
    setIsMenuOpen(false);
    onSelectSection(id);
  };

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(event.target as Node)
      ) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-canvas">
      <div className="border-b border-hairline bg-canvas">
        <div className="mx-auto grid h-14 max-w-[900px] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-6">
          <a
            href="#overview"
            onClick={() => handleNavSelect('overview')}
            aria-label="Ferian Bagaskara — Overview"
            className="inline-flex min-h-11 min-w-11 items-center justify-self-start text-[15px] font-bold tracking-[-0.03em] text-accent transition-colors hover:text-accent-hover lg:min-h-0 lg:min-w-0"
          >
            {portfolio.brand.monogram}
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-sections-menu"
            aria-label="Toggle sections menu"
            className={`inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 justify-self-center px-2 text-[13px] font-medium transition-colors md:hidden ${
              isMenuOpen ? 'text-ink' : 'text-muted hover:text-ink'
            }`}
          >
            <span>Sections</span>
            <ChevronDown
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className={`transition-transform duration-150 ${
                isMenuOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          <nav
            aria-label="Primary"
            className="hidden items-center justify-self-center whitespace-nowrap md:flex md:gap-5 lg:gap-6"
          >
            {portfolio.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavSelect(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`inline-flex h-14 items-center border-b-2 text-[13px] transition-colors ${
                    isActive
                      ? 'border-accent font-medium text-ink'
                      : 'border-transparent text-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="-mr-2 inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center justify-self-end text-muted transition-colors hover:text-ink lg:mr-0 lg:h-8 lg:min-h-0 lg:w-8 lg:min-w-0"
          >
            {theme === 'dark' ? (
              <Sun size={16} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon size={16} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <nav
        id="mobile-sections-menu"
        aria-label="Section navigation"
        hidden={!isMenuOpen}
        className="absolute inset-x-0 top-full border-b border-hairline bg-canvas md:hidden"
      >
        <div className="mx-auto max-w-[900px] divide-y divide-hairline-subtle px-4 sm:px-6">
          {portfolio.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavSelect(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`flex min-h-11 items-center border-l-2 pl-3 text-sm transition-colors ${
                  isActive
                    ? 'border-l-accent font-semibold text-accent'
                    : 'border-l-transparent text-muted hover:text-ink'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>
    </header>
  );
}
