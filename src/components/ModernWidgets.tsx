import { ArrowUp, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PORTFOLIO_SECTIONS } from '../hooks/useActiveSection';

export function SectionRail({ activeId }: { activeId: string }) {
  return (
    <nav
      aria-label="Section quick rail"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {PORTFOLIO_SECTIONS.map((sec) => {
        const active = activeId === sec.id;
        return (
          <a
            key={sec.id}
            href={`#${sec.id}`}
            aria-label={`Jump to ${sec.label}`}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={`rounded-md bg-[#06172c]/90 px-2 py-0.5 text-[11px] font-medium backdrop-blur-sm transition-all duration-200 ${
                active
                  ? 'translate-x-0 text-cyan-200 opacity-100 ring-1 ring-cyan-400/35'
                  : 'translate-x-2 text-[#8cb6d6] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
              }`}
            >
              {sec.label}
            </span>
            <span
              className={`block rounded-full transition-all duration-200 ${
                active
                  ? 'h-2.5 w-2.5 bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.85)]'
                  : 'h-1.5 w-1.5 bg-[#2a5c8a] group-hover:h-2 group-hover:w-2 group-hover:bg-cyan-400'
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(y > 320);
      setProgress(total > 0 ? Math.min(1, Math.max(0, y / total)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll back to top"
      className={`fixed bottom-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#061529]/90 text-cyan-200 shadow-[0_8px_30px_rgba(2,12,28,0.7)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#09213b] hover:text-cyan-100 ${
        visible
          ? 'pointer-events-auto translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <svg
        viewBox="0 0 44 44"
        className="pointer-events-none absolute inset-0 h-full w-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#164068"
          strokeWidth="2"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#22d3ee"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
      <ArrowUp className="relative h-4 w-4" />
    </button>
  );
}

export function AddisLocalClock() {
  const [timeText, setTimeText] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Africa/Addis_Ababa',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setTimeText(formatted);
      } catch {
        setTimeText('');
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!timeText) return null;

  return (
    <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-[#164068] bg-[#051122]/85 px-4 py-3 text-xs">
      <span className="inline-flex items-center gap-2 text-[#9ec4df]">
        <Clock className="h-3.5 w-3.5 text-cyan-300" />
        <span>Addis Ababa Local Time (EAT)</span>
      </span>
      <span className="font-mono font-medium text-cyan-200 tabular-nums">{timeText}</span>
    </div>
  );
}
