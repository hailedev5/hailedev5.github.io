import { Terminal } from 'lucide-react';
import { useState } from 'react';
import { getCurrentAge } from '../utils/age';

interface CommandEntry {
  cmd: string;
  lines: string[];
}

const QUICK_COMMANDS = ['whoami', 'skills', 'certs', 'pricing', 'contact', 'clear'] as const;

export function InteractiveTerminal() {
  const age = getCurrentAge();
  const [history, setHistory] = useState<CommandEntry[]>([
    {
      cmd: 'whoami',
      lines: [
        `Hailemariam Tesfaye (${age}) · Addis Ababa, Ethiopia`,
        'Full-Stack Software Developer · AI / ML / LLM / DL Specialist',
      ],
    },
  ]);

  const runCommand = (cmd: (typeof QUICK_COMMANDS)[number]) => {
    if (cmd === 'clear') {
      setHistory([]);
      return;
    }

    const outputs: Record<Exclude<(typeof QUICK_COMMANDS)[number], 'clear'>, string[]> = {
      whoami: [
        `Hailemariam Tesfaye (${age}) · Addis Ababa, Ethiopia`,
        'Full-Stack Software Developer · AI / ML / LLM / DL Specialist',
      ],
      skills: [
        'Languages  : HTML5, CSS3, JS, TypeScript, Python, Markdown',
        'Backend/DB : Node.js, PostgreSQL, MongoDB',
        'Frameworks : React, Tailwind CSS, AI / ML / LLM / DL',
      ],
      certs: [
        '1. Udacity — Artificial Intelligence Fundamentals (Sep 2025)',
        '2. Codeliber — HTML Course Completion (Sep 2026)',
      ],
      pricing: [
        'Portfolio / Landing Site  -> from 3,000 ETB',
        'Full-Stack Web App        -> from 5,500 ETB',
        'AI / ML / LLM Integration -> from 6,500 ETB',
        'App Development           -> from 8,000 ETB',
      ],
      contact: [
        'Email    : hailedev5@gmail.com',
        'Phone    : +251955167878',
        'GitHub   : github.com/hailedev5',
        'Telegram : @hailedev5 · Channel: @haile_software',
      ],
    };

    setHistory((prev) => [...prev.slice(-3), { cmd, lines: outputs[cmd] }]);
  };

  return (
    <div className="spotlight-card overflow-hidden rounded-2xl border border-[#174570] bg-[#041022]/88 shadow-[0_20px_50px_rgba(2,10,26,0.55)] backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#13365a] bg-[#030b19]/90 px-4 py-2.5">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-cyan-200">
          <Terminal className="h-3.5 w-3.5 text-cyan-300" />
          hailedev5@portfolio:~$
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="rounded-md border border-[#164068] bg-[#06172c] px-2 py-1 font-mono text-[11px] text-[#9ec5df] transition-all duration-150 hover:-translate-y-px hover:border-cyan-400/60 hover:text-cyan-200"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      <div className="min-h-[126px] space-y-3 p-4 font-mono text-xs leading-relaxed">
        {history.length === 0 ? (
          <p className="text-[#638fb5]">Terminal cleared. Click any command above to explore.</p>
        ) : (
          history.map((entry, idx) => (
            <div key={`${entry.cmd}-${idx}`} className="animate-subtle-rise">
              <p className="text-cyan-300">
                <span className="text-[#5f8eb4]">$ </span>
                {entry.cmd}
              </p>
              <div className="mt-1 space-y-0.5 pl-3 text-[#c8e7fb]">
                {entry.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
