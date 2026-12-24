import { ArrowUpRight, Moon, Sun } from 'lucide-react';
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
      <div className="mx-auto flex h-14 max-w-[1040px] items-center justify-between px-6">
        <a
          href="#overview"
          onClick={() => onSelectSection('overview')}
          className="inline-flex items-center gap-2.5 text-ink"
        >
          <span className="inline-flex h-6 w-7 items-center justify-center rounded-md border border-control-border bg-surface font-mono text-xs font-semibold text-ink">
            {portfolio.brand.monogram}
          </span>
          <span className="hidden font-mono text-xs text-ink lg:inline">
            {portfolio.brand.domain}
          </span>
        </a>

        <div className="flex items-center gap-3 lg:gap-4">
          <nav
            aria-label="Primary"
            className="hidden items-center gap-4 md:flex lg:gap-5"
          >
            {portfolio.nav.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => onSelectSection(item.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`inline-flex h-14 items-center border-b-2 text-sm transition-colors ${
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

          <span
            className="hidden h-4 w-px bg-hairline md:block"
            aria-hidden="true"
          />

          <a
            href={portfolio.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={13} strokeWidth={1.75} aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-control-border bg-surface text-muted transition-colors hover:text-ink"
          >
            {theme === 'dark' ? (
              <Sun size={15} strokeWidth={1.75} aria-hidden="true" />
            ) : (
              <Moon size={15} strokeWidth={1.75} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className="no-scrollbar overflow-x-auto border-t border-hairline md:hidden">
        <nav
          aria-label="Section navigation"
          className="flex items-center justify-between gap-2.5 whitespace-nowrap px-6 sm:justify-start sm:gap-5"
        >
          {portfolio.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => onSelectSection(item.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`inline-flex h-10 shrink-0 items-center border-b-2 text-[11px] transition-colors sm:text-xs ${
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
