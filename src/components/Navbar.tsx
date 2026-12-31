import { ChevronDown, Moon, Sun } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { portfolio } from '../data/portfolio';
import type { Theme } from '../hooks/useTheme';

interface NavbarProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
  onSelectSection: (id: string) => void;
}

export function Navbar({ activeSection, theme, onToggleTheme, onSelectSection }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);

  const handleNavSelect = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setIsMenuOpen(false);
    onSelectSection(id);
    // Preserve the ordinary anchor's native URL and history update. Explicitly
    // position and focus its target, because closing the mobile disclosure can
    // otherwise hide the clicked anchor before the native scroll is applied.
    const target = document.getElementById(id);
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };

  useEffect(() => {
    if (!isMenuOpen) return;
    const close = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsMenuOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const focusOut = (event: FocusEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setIsMenuOpen(false);
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', escape);
    document.addEventListener('focusin', focusOut);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', escape);
      document.removeEventListener('focusin', focusOut);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const bar = barRef.current;
    const menuButton = menuButtonRef.current;
    if (!bar || !menuButton) return;
    let wasDesktop = getComputedStyle(menuButton).display === 'none';
    let lastFocused: Element | null = document.activeElement;
    const rememberFocus = (event: FocusEvent) => { lastFocused = event.target as Element; };
    const forgetOutsidePointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) lastFocused = null;
    };
    document.addEventListener('focusin', rememberFocus);
    document.addEventListener('pointerdown', forgetOutsidePointer);
    const resize = () => {
      document.documentElement.style.setProperty('--header-height', `${bar.getBoundingClientRect().height}px`);
      const isDesktop = getComputedStyle(menuButton).display === 'none';
      if (isDesktop !== wasDesktop) {
        // Browsers may blur a link as soon as its CSS becomes hidden,
        // before resize observers run. Retain its last real focus target.
        const focused = document.activeElement === document.body ? lastFocused : document.activeElement;
        if (isDesktop) {
          if (focused === menuButton || mobileNavRef.current?.contains(focused)) {
            const href = focused?.getAttribute('href');
            const links = Array.from(desktopNavRef.current?.querySelectorAll('a') ?? []);
            (links.find((link) => link.getAttribute('href') === href) ?? links.find((link) => link.hasAttribute('aria-current')) ?? links[0])?.focus();
          }
          setIsMenuOpen(false);
        } else if (desktopNavRef.current?.contains(focused)) {
          menuButton.focus();
        }
        wasDesktop = isDesktop;
      }
    };
    const observer = new ResizeObserver(resize);
    observer.observe(bar);
    window.addEventListener('resize', resize);
    resize();
    return () => {
      observer.disconnect(); window.removeEventListener('resize', resize);
      document.removeEventListener('focusin', rememberFocus);
      document.removeEventListener('pointerdown', forgetOutsidePointer);
    };
  }, []);

  const links = portfolio.nav.map((item) => (
    <a key={item.id} href={`#${item.id}`} onClick={(event) => handleNavSelect(event, item.id)}
      aria-current={activeSection === item.id ? 'location' : undefined}>
      {item.label}
    </a>
  ));

  return (
    <header ref={headerRef} className="site-header">
      <div ref={barRef} className="header-bar">
        <a href="#overview" onClick={(event) => handleNavSelect(event, 'overview')}
          aria-label="Ferian Bagaskara — Overview" className="brand">{portfolio.brand.monogram}</a>
        <button ref={menuButtonRef} type="button" className="sections-toggle"
          onClick={() => setIsMenuOpen((open) => !open)} aria-expanded={isMenuOpen}
          aria-controls="mobile-sections-menu">
          Sections <ChevronDown size={16} aria-hidden="true" className={isMenuOpen ? 'chevron-open' : ''} />
        </button>
        <nav ref={desktopNavRef} aria-label="Primary" className="desktop-nav">{links}</nav>
        <button type="button" onClick={onToggleTheme} className="theme-toggle"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
          {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
      </div>
      <nav ref={mobileNavRef} id="mobile-sections-menu" aria-label="Section navigation"
        hidden={!isMenuOpen} className="mobile-nav">{links}</nav>
    </header>
  );
}
