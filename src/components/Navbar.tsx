import {
  Award,
  Briefcase,
  Code2,
  Flame,
  FolderGit2,
  Mail,
  Menu,
  Pause,
  Play,
  Search,
  User,
  X,
} from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { id: 'about', href: '#about', label: 'About', icon: User },
  { id: 'stack', href: '#stack', label: 'Stack', icon: Code2 },
  { id: 'projects', href: '#projects', label: 'Projects', icon: FolderGit2 },
  { id: 'certificates', href: '#certificates', label: 'Certificates', icon: Award },
  { id: 'services', href: '#services', label: 'Pricing', icon: Briefcase },
  { id: 'contact', href: '#contact', label: 'Contact', icon: Mail },
];

interface NavbarProps {
  activeSection: string;
  onOpenPalette: () => void;
  matrixPaused: boolean;
  onToggleMatrix: () => void;
  fireCursorEnabled: boolean;
  onToggleFireCursor: () => void;
}

export function Navbar({
  activeSection,
  onOpenPalette,
  matrixPaused,
  onToggleMatrix,
  fireCursorEnabled,
  onToggleFireCursor,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    const updateIndicator = () => {
      const container = navRef.current;
      const target = linkRefs.current[activeSection];
      if (!container || !target) {
        setIndicator((prev) => ({ ...prev, visible: false }));
        return;
      }
      const cRect = container.getBoundingClientRect();
      const tRect = target.getBoundingClientRect();
      setIndicator({
        left: tRect.left - cRect.left,
        width: tRect.width,
        visible: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection, scrolled]);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'px-3 pt-2.5 sm:px-6' : 'px-0 pt-0'
      }`}
    >
      <div
        className={`mx-auto flex items-center justify-between gap-4 transition-all duration-300 ${
          scrolled
            ? 'h-14 max-w-6xl rounded-2xl border border-cyan-400/25 bg-[#041022]/88 px-4 shadow-[0_14px_40px_rgba(2,10,26,0.72),0_0_24px_rgba(34,211,238,0.08)] backdrop-blur-xl sm:px-5'
            : 'h-16 max-w-6xl border-b border-[#13365a]/75 bg-[#030914]/75 px-6 backdrop-blur-md'
        }`}
      >
        {/* Zone 1: Animated Orbital Logo & Single-Line Brand */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap text-sm font-semibold tracking-tight text-[#eaf7ff] transition-colors hover:text-cyan-300 sm:text-base"
        >
          <BrandLogo
            className={`shrink-0 transition-all duration-300 ${
              scrolled ? 'h-7 w-7' : 'h-8 w-8'
            }`}
          />
          <span>Hailemariam Tesfaye</span>
        </a>

        {/* Zone 2: Animated Scroll-Spy Sliding Indicator Nav */}
        <nav
          ref={navRef}
          aria-label="Primary navigation"
          className="relative hidden items-center gap-0.5 rounded-xl border border-[#14395e]/80 bg-[#051226]/75 p-1 lg:flex"
        >
          {/* Sliding active highlight capsule */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute top-1 bottom-1 rounded-lg border border-cyan-400/40 bg-gradient-to-b from-cyan-400/20 to-sky-500/10 shadow-[0_0_16px_rgba(34,211,238,0.18)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              indicator.visible ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              transform: `translateX(${indicator.left}px)`,
              width: `${indicator.width}px`,
            }}
          />

          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative z-10 whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-200 ${
                  isActive ? 'text-cyan-200' : 'text-[#90b8d8] hover:text-[#eef8ff]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Modern Interactive Controls + Primary Action */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Quick Jump / Command Palette */}
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick jump search (Ctrl+K)"
            title="Quick Jump (Ctrl+K)"
            className="hidden h-9 items-center gap-2 whitespace-nowrap rounded-lg border border-[#164068] bg-[#06162b]/90 px-2.5 text-xs text-[#9ec4df] transition-all duration-200 hover:border-cyan-400/55 hover:text-cyan-200 sm:inline-flex"
          >
            <Search className="h-3.5 w-3.5 text-cyan-300" />
            <span className="hidden font-mono text-[10px] text-[#6d9bc0] xl:inline">Ctrl+K</span>
          </button>

          {/* Toggle 00100 Binary Matrix animation */}
          <button
            type="button"
            onClick={onToggleMatrix}
            aria-pressed={matrixPaused}
            aria-label={matrixPaused ? 'Resume binary background animation' : 'Pause binary background animation'}
            title={matrixPaused ? 'Resume 00100 matrix' : 'Pause 00100 matrix'}
            className={`hidden h-9 w-9 items-center justify-center rounded-lg border transition-all duration-200 md:inline-flex ${
              matrixPaused
                ? 'border-[#164068] bg-[#06162b] text-[#789fc0] hover:border-cyan-400/55 hover:text-cyan-200'
                : 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300 hover:border-cyan-300'
            }`}
          >
            {matrixPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>

          {/* Toggle Fireball Cursor */}
          <button
            type="button"
            onClick={onToggleFireCursor}
            aria-pressed={fireCursorEnabled}
            aria-label={fireCursorEnabled ? 'Disable cyan fireball cursor' : 'Enable cyan fireball cursor'}
            title={fireCursorEnabled ? 'Fireball cursor: On' : 'Fireball cursor: Off'}
            className={`hidden h-9 w-9 items-center justify-center rounded-lg border transition-all duration-200 md:inline-flex ${
              fireCursorEnabled
                ? 'border-cyan-400/45 bg-cyan-400/14 text-cyan-200 shadow-[0_0_12px_rgba(34,211,238,0.22)] hover:border-cyan-300'
                : 'border-[#164068] bg-[#06162b] text-[#789fc0] hover:border-cyan-400/55 hover:text-cyan-200'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
          </button>

          {/* Primary CTA */}
          <a
            href="#contact"
            className="hidden h-9 whitespace-nowrap shrink-0 items-center rounded-lg bg-gradient-to-r from-cyan-400 to-sky-400 px-3.5 text-xs font-semibold text-[#020d1a] shadow-[0_0_20px_rgba(34,211,238,0.22)] transition-all duration-200 hover:-translate-y-px hover:from-cyan-300 hover:to-sky-300 md:inline-flex"
          >
            Start Project
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#164068] bg-[#06162b]/90 text-[#c7e6f3] transition-colors hover:border-cyan-400/55 hover:text-cyan-300 lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile / Tablet Drawer */}
      <div
        className={`mx-auto max-w-6xl overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] lg:hidden ${
          menuOpen ? 'max-h-[480px] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        } ${scrolled ? 'mt-2' : ''}`}
      >
        <nav
          aria-label="Mobile navigation"
          className={`border border-[#153d63] bg-[#051122]/96 px-5 py-4 backdrop-blur-xl ${
            scrolled ? 'rounded-2xl shadow-2xl' : 'border-x-0 border-t-0'
          }`}
        >
          <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex min-h-[44px] items-center gap-2.5 rounded-xl border px-3 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border-cyan-400/45 bg-cyan-400/12 text-cyan-200'
                      : 'border-transparent text-[#bddcf2] hover:bg-cyan-400/8 hover:text-cyan-200'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#13365a] pt-3">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPalette();
              }}
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#164068] bg-[#06162b] px-3 text-xs font-medium text-[#b8dcf4] hover:border-cyan-400/50"
            >
              <Search className="h-3.5 w-3.5 text-cyan-300" />
              Quick Search
            </button>
            <button
              type="button"
              onClick={onToggleMatrix}
              className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-lg border border-[#164068] bg-[#06162b] px-3 text-xs font-medium text-[#b8dcf4] hover:border-cyan-400/50"
            >
              {matrixPaused ? <Play className="h-3.5 w-3.5 text-cyan-300" /> : <Pause className="h-3.5 w-3.5 text-cyan-300" />}
              {matrixPaused ? 'Play Matrix' : 'Pause Matrix'}
            </button>
          </div>

          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2 text-sm font-semibold text-[#020d1a] transition-colors hover:from-cyan-300 hover:to-sky-300"
          >
            Start Project (from 3,000 ETB)
          </a>
        </nav>
      </div>
    </header>
  );
}
