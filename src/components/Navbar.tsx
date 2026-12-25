import { Moon, Sun } from 'lucide-react';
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
  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-canvas">
      <div className="mx-auto flex h-14 max-w-[900px] items-center justify-between px-6 md:grid md:grid-cols-[1fr_auto_1fr]">
        <a
          href="#overview"
          onClick={() => onSelectSection('overview')}
          aria-label="Ferian Bagaskara — Overview"
          className="justify-self-start text-[15px] font-bold tracking-[-0.03em] text-accent transition-colors hover:text-accent-hover"
        >
          {portfolio.brand.monogram}
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center justify-self-center whitespace-nowrap md:flex md:gap-4 lg:gap-6"
        >
          {portfolio.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => onSelectSection(item.id)}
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
          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center justify-self-end text-muted transition-colors hover:text-ink"
        >
          {theme === 'dark' ? (
            <Sun size={16} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Moon size={16} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      <div className="no-scrollbar overflow-x-auto border-t border-hairline-subtle md:hidden">
        <nav
          aria-label="Section navigation"
          className="mx-auto flex max-w-[900px] items-center gap-5 whitespace-nowrap px-6"
        >
          {portfolio.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => onSelectSection(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`inline-flex h-10 shrink-0 items-center border-b-2 text-xs transition-colors ${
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
      </div>
    </header>
  );
}
