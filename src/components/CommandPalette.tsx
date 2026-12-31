import {
  ArrowRight,
  Award,
  Briefcase,
  Code2,
  Copy,
  FolderGit2,
  Mail,
  Phone,
  Search,
  Send,
  User,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';

interface PaletteAction {
  id: string;
  label: string;
  group: 'Navigate' | 'Quick Actions';
  hint?: string;
  icon: typeof Code2;
  onSelect: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNotify: (message: string) => void;
}

export function CommandPalette({ open, onClose, onNotify }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<PaletteAction[]>(() => {
    const jump = (hash: string) => {
      onClose();
      const target = document.querySelector(hash);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const copy = async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        onNotify(`${label} copied to clipboard`);
      } catch {
        onNotify(text);
      }
      onClose();
    };

    return [
      { id: 'nav-about', label: 'About & Journey', group: 'Navigate', hint: '#about', icon: User, onSelect: () => jump('#about') },
      { id: 'nav-stack', label: 'Languages & Tech Stack', group: 'Navigate', hint: '#stack', icon: Code2, onSelect: () => jump('#stack') },
      { id: 'nav-projects', label: 'GitHub Projects (hailedev5)', group: 'Navigate', hint: '#projects', icon: FolderGit2, onSelect: () => jump('#projects') },
      { id: 'nav-certs', label: 'Verified Certificates', group: 'Navigate', hint: '#certificates', icon: Award, onSelect: () => jump('#certificates') },
      { id: 'nav-services', label: 'Development Pricing (3,000 ETB+)', group: 'Navigate', hint: '#services', icon: Briefcase, onSelect: () => jump('#services') },
      { id: 'nav-contact', label: 'Contact & Project Estimator', group: 'Navigate', hint: '#contact', icon: Mail, onSelect: () => jump('#contact') },
      { id: 'act-email', label: 'Copy Email Address', group: 'Quick Actions', hint: 'hailedev5@gmail.com', icon: Copy, onSelect: () => copy('hailedev5@gmail.com', 'Email') },
      { id: 'act-phone', label: 'Copy Phone Number', group: 'Quick Actions', hint: '+251955167878', icon: Phone, onSelect: () => copy('+251955167878', 'Phone number') },
      { id: 'act-tg', label: 'Open Telegram @hailedev5', group: 'Quick Actions', hint: 't.me/hailedev5', icon: Send, onSelect: () => { onClose(); window.open('https://t.me/hailedev5', '_blank', 'noopener,noreferrer'); } },
      { id: 'act-gh', label: 'Open GitHub Profile', group: 'Quick Actions', hint: 'github.com/hailedev5', icon: FolderGit2, onSelect: () => { onClose(); window.open('https://github.com/hailedev5', '_blank', 'noopener,noreferrer'); } },
    ];
  }, [onClose, onNotify]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint && a.hint.toLowerCase().includes(q))
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (event.key === 'Enter' && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation menu"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#02060e]/78 px-4 pt-[14vh] backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#1d588e] bg-[#061529] shadow-[0_32px_80px_rgba(2,10,24,0.85)]"
      >
        <div className="flex items-center gap-3 border-b border-[#13365a] px-4 py-3">
          <Search className="h-4 w-4 shrink-0 text-cyan-300" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section or copy contact info..."
            className="w-full bg-transparent text-sm text-[#eef8ff] placeholder:text-[#638fb5] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quick navigation"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#174570] text-[#8db7d8] hover:border-cyan-400/60 hover:text-cyan-200"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="px-3 py-6 text-center text-xs text-[#7da7ca]">
              No matching commands found.
            </p>
          ) : (
            filtered.map((action, idx) => {
              const Icon = action.icon;
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={action.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={action.onSelect}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                    isSelected
                      ? 'bg-cyan-400/14 text-cyan-100'
                      : 'text-[#b7d9f2] hover:bg-cyan-400/10'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Icon className={`h-4 w-4 shrink-0 ${isSelected ? 'text-cyan-300' : 'text-[#6c9dc2]'}`} />
                    <span className="truncate font-medium">{action.label}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-[#6d9bc0]">
                    {action.hint && <span className="hidden sm:inline">{action.hint}</span>}
                    <ArrowRight className="h-3 w-3 opacity-60" />
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#13365a] bg-[#040d1d] px-4 py-2 text-[11px] text-[#6b98bc]">
          <span>Use ↑ ↓ and Enter to select</span>
          <span className="font-mono">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
