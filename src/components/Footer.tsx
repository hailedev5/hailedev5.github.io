import { Search } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onOpenPalette: () => void;
}

export function Footer({ onOpenPalette }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-[#13365a]/80 bg-[#020710]/90 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <BrandLogo className="h-8 w-8 shrink-0" />
          <div>
            <p className="font-display text-sm font-semibold text-[#e6f6fc]">
              Hailemariam Tesfaye
            </p>
            <p className="text-xs text-[#7ea6ba]">
              © {year} All rights reserved
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-5 text-xs text-[#93b7ca]"
        >
          <a href="#about" className="transition-colors hover:text-cyan-300">
            About
          </a>
          <a href="#stack" className="transition-colors hover:text-cyan-300">
            Stack
          </a>
          <a href="#projects" className="transition-colors hover:text-cyan-300">
            Projects
          </a>
          <a href="#certificates" className="transition-colors hover:text-cyan-300">
            Certificates
          </a>
          <a href="#services" className="transition-colors hover:text-cyan-300">
            Pricing
          </a>
          <a href="tel:+251955167878" className="font-mono transition-colors hover:text-cyan-300">
            +251955167878
          </a>
          <a
            href="https://github.com/hailedev5"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cyan-300"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/hailedev5"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cyan-300"
          >
            LinkedIn
          </a>
          <a
            href="https://t.me/haile_software"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-cyan-300"
          >
            Channel
          </a>
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#174570] bg-[#061426] px-2.5 py-1 text-[11px] font-medium text-cyan-200 transition-colors hover:border-cyan-400/60"
          >
            <Search className="h-3 w-3" />
            <span>Quick Jump</span>
            <span className="font-mono text-[#6fa0c4]">Ctrl+K</span>
          </button>
        </nav>
      </div>
    </footer>
  );
}
