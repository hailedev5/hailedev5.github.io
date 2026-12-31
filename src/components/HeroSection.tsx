import { ArrowDownRight, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { getCurrentAge } from '../utils/age';
import { AnimatedCounter } from './AnimatedCounter';
import { BrandLogo } from './BrandLogo';
import { ScrollReveal } from './ScrollReveal';
import { TypingText } from './TypingText';

const ROLES = [
  'Full-Stack Software Developer',
  'AI, ML, LLM & DL Specialist',
  'Clean Code Enthusiast',
  'Web & App Engineer',
];

function buildPythonDictLines(age: number): string[] {
  return [
    'developer = {',
    '    "name": "Hailemariam Tesfaye",',
    `    "age": ${age},`,
    '    "role": "Full-Stack Developer",',
    '    "expertise": ["AI", "ML", "LLM", "DL"],',
    '    "github": "hailedev5",',
    '    "phone": "+251955167878",',
    '    "projects_shipped": "5+",',
    '    "starting_rate": "3,000 ETB",',
    '}',
    '',
    'print(developer["name"])  # Ready to build',
  ];
}

function renderPythonLine(line: string) {
  if (!line.trim()) return <span>&nbsp;</span>;

  if (line.startsWith('developer = {')) {
    return (
      <>
        <span className="text-sky-300">developer</span>
        <span className="text-[#9ec5d8]"> = {'{'}</span>
      </>
    );
  }

  if (line === '}') {
    return <span className="text-[#9ec5d8]">{'}'}</span>;
  }

  if (line.startsWith('print(')) {
    const commentIdx = line.indexOf('#');
    const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
    const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';
    return (
      <>
        <span className="text-cyan-300">{codePart.slice(0, 5)}</span>
        <span className="text-[#9ec5d8]">(</span>
        <span className="text-sky-300">developer</span>
        <span className="text-[#9ec5d8]">[</span>
        <span className="text-sky-200">"name"</span>
        <span className="text-[#9ec5d8]">])</span>
        {commentPart && <span className="text-[#5d8b9f]"> {commentPart}</span>}
      </>
    );
  }

  const colonIdx = line.indexOf(':');
  if (colonIdx > -1) {
    const keyPart = line.slice(0, colonIdx);
    const valPart = line.slice(colonIdx + 1);
    const leadingSpaces = keyPart.match(/^\s*/)?.[0] ?? '';
    const trimmedKey = keyPart.trim();

    return (
      <>
        <span>{leadingSpaces}</span>
        <span className="text-cyan-300">{trimmedKey}</span>
        <span className="text-[#9ec5d8]">:</span>
        {valPart.includes('"') ? (
          <span className="text-sky-200">{valPart}</span>
        ) : (
          <span className="text-sky-300">{valPart}</span>
        )}
      </>
    );
  }

  return <span className="text-[#cde8f4]">{line}</span>;
}

interface HeroSectionProps {
  liveRepoCount: number | null;
}

export function HeroSection({ liveRepoCount }: HeroSectionProps) {
  const [age, setAge] = useState(() => getCurrentAge());
  const [charCount, setCharCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const pythonDictLines = useMemo(() => buildPythonDictLines(age), [age]);
  const fullScript = useMemo(() => pythonDictLines.join('\n'), [pythonDictLines]);

  const shippedTarget = liveRepoCount && liveRepoCount >= 5 ? liveRepoCount : 5;

  // Keep age automatically synced if the page stays open across September 19
  useEffect(() => {
    const refreshAge = () => setAge(getCurrentAge());
    const intervalId = window.setInterval(refreshAge, 60 * 60 * 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setCharCount(fullScript.length);
      setIsPlaying(false);
      return;
    }

    if (!isPlaying) return;

    const timer = window.setTimeout(
      () => {
        setCharCount((prev) => {
          if (prev >= fullScript.length) {
            return 0;
          }
          return prev + 1;
        });
      },
      charCount >= fullScript.length ? 2200 : 28
    );

    return () => window.clearTimeout(timer);
  }, [charCount, isPlaying, fullScript]);

  const visibleLines = useMemo(() => {
    const slice = fullScript.slice(0, charCount);
    return slice.split('\n');
  }, [charCount, fullScript]);

  const handleReplay = () => {
    setCharCount(0);
    setIsPlaying(true);
  };

  return (
    <section id="top" className="relative z-10 pt-14 pb-16 md:pt-20 md:pb-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Split-screen hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic anchor */}
          <ScrollReveal variant="left" className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-cyan-300/90">
              {age}-year-old software developer
              <span className="mx-2 text-[#2b5870]" aria-hidden="true">
                ·
              </span>
              Addis Ababa, Ethiopia
            </p>

            <h1
              className="mt-4 font-display text-[clamp(2.5rem,4.8vw,4rem)] font-bold leading-[1.06] tracking-tight text-[#f0faff]"
              style={{ textWrap: 'balance' }}
            >
              Hailemariam Tesfaye
            </h1>

            <div className="mt-4 min-h-[2.25rem] font-mono text-base font-medium text-cyan-300 sm:text-lg md:text-xl">
              <TypingText phrases={ROLES} />
            </div>

            <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-[#a8c8d8]">
              I design and engineer fast full-stack web applications, mobile apps, and intelligent
              AI, ML, LLM, and deep learning systems with clean, maintainable architecture.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="btn-sheen inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-cyan-400 px-6 py-2.5 text-sm font-semibold text-[#020d1a] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-300"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#194875] bg-[#06172c]/80 px-5 py-2.5 text-sm font-medium text-[#d7eef8] transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-cyan-200"
              >
                Request a Build from 3,000 ETB
                <ArrowDownRight className="h-4 w-4 text-cyan-400" />
              </a>
            </div>
          </ScrollReveal>

          {/* Right column: Animated Logo Image + Looping Python Dictionary Code Showcase */}
          <ScrollReveal variant="right" delay={120} className="flex flex-col lg:col-span-6">
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#194e7d] bg-[#051122]/92 shadow-[0_24px_60px_rgba(2,10,16,0.65)] backdrop-blur-sm">
              {/* Top subtle scan shimmer bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-cyan-400/[0.06] to-transparent"
              />

              {/* Animated Emblem Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#13365a] bg-[#040c19]/90 px-5 py-4">
                <div className="flex items-center gap-4">
                  <BrandLogo className="h-14 w-14 sm:h-16 sm:w-16" animated showOrbit />
                  <div>
                    <p className="font-display text-base font-semibold text-[#f0faff]">
                      Hailemariam Tesfaye
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-cyan-300/90">
                      developer_profile.py
                    </p>
                  </div>
                </div>

                {/* Animation Controls */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause Python animation' : 'Play Python animation'}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#184672] bg-[#06172c] text-[#9ec5d8] transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
                  >
                    {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={handleReplay}
                    aria-label="Replay Python dictionary animation"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#184672] bg-[#06172c] text-[#9ec5d8] transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Looping GIF-Style Animated Python Dictionary Code Block */}
              <div className="relative flex-1 overflow-x-auto p-5 font-mono text-[12.5px] leading-6 sm:text-[13.5px]">
                {/* Subtle vertical scan line */}
                <div
                  aria-hidden="true"
                  className="animate-code-scan pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-cyan-400/[0.06] to-transparent"
                />

                <div className="relative min-h-[18.5rem] space-y-0.5">
                  {pythonDictLines.map((_, idx) => {
                    const currentVisible = visibleLines[idx];
                    const isCurrentLine = idx === visibleLines.length - 1;
                    const isEmptyPlaceholder = currentVisible === undefined;

                    return (
                      <div key={idx} className="flex items-start gap-4 whitespace-pre">
                        <span
                          aria-hidden="true"
                          className="w-5 shrink-0 select-none text-right text-[#3c6579] tabular-nums"
                        >
                          {idx + 1}
                        </span>
                        <span className={isEmptyPlaceholder ? 'opacity-0' : 'opacity-100'}>
                          {isEmptyPlaceholder ? ' ' : renderPythonLine(currentVisible)}
                          {isCurrentLine && (
                            <span
                              aria-hidden="true"
                              className="animate-caret ml-0.5 inline-block h-[1em] w-[7px] translate-y-[0.14em] bg-cyan-400/90"
                            />
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quiet Output Strip */}
              <div className="flex items-center justify-between border-t border-[#13365a] bg-[#030a16]/90 px-5 py-2.5 font-mono text-xs text-[#89aec1]">
                <span>
                  Output:{' '}
                  <span className="text-cyan-300">
                    {charCount >= fullScript.length - 12 ? 'Hailemariam Tesfaye' : 'Running...'}
                  </span>
                </span>
                <span className="text-[#5d869c]">Python 3.12</span>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Full-width 4-column animated fast-counting stats strip */}
        <ScrollReveal variant="up" delay={160}>
          <div className="mt-12 grid grid-cols-2 divide-y divide-[#13365a] rounded-2xl border border-[#13365a] bg-[#061324]/75 backdrop-blur-sm md:grid-cols-4 md:divide-x md:divide-y-0">
          <div className="p-6">
            <p className="font-display text-3xl font-bold tracking-tight text-cyan-300 sm:text-4xl">
              <AnimatedCounter target={shippedTarget} suffix="+" duration={850} />
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#d8eef8]">Projects Shipped</p>
            <p className="mt-0.5 text-xs text-[#7ea6ba]">Web apps, tools &amp; GitHub repos</p>
          </div>

          <div className="p-6">
            <p className="font-display text-3xl font-bold tracking-tight text-[#e6f6fc] sm:text-4xl">
              <AnimatedCounter target={age} duration={700} />
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#d8eef8]">Years Old</p>
            <p className="mt-0.5 text-xs text-[#7ea6ba]">Updates yearly on Sep 19</p>
          </div>

          <div className="p-6">
            <p className="font-display text-3xl font-bold tracking-tight text-[#e6f6fc] sm:text-4xl">
              <AnimatedCounter target={12} suffix="+" duration={800} />
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#d8eef8]">Core Technologies</p>
            <p className="mt-0.5 text-xs text-[#7ea6ba]">Languages, DBs &amp; AI stacks</p>
          </div>

          <div className="p-6">
            <p className="font-display text-3xl font-bold tracking-tight text-cyan-300 sm:text-4xl">
              <AnimatedCounter target={3000} suffix=" ETB" duration={950} />
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#d8eef8]">Starting Rate</p>
            <p className="mt-0.5 text-xs text-[#7ea6ba]">Web &amp; app development</p>
          </div>
        </div>
        </ScrollReveal>
      </div>

      {/* Subtle animated marquee ribbon divider */}
      <div className="mt-16 overflow-hidden border-y border-[#13365a]/70 bg-[#040d1d]/60 py-3">
        <div className="animate-marquee flex items-center gap-8 text-xs font-medium tracking-wider text-[#7ca4b8]">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex shrink-0 items-center gap-8 pr-8">
              <span>Full-Stack Development</span>
              <span aria-hidden="true" className="text-cyan-500/60">·</span>
              <span>AI, ML, LLM &amp; Deep Learning</span>
              <span aria-hidden="true" className="text-cyan-500/60">·</span>
              <span>Clean Code Engineering</span>
              <span aria-hidden="true" className="text-cyan-500/60">·</span>
              <span>PostgreSQL &amp; MongoDB</span>
              <span aria-hidden="true" className="text-cyan-500/60">·</span>
              <span>TypeScript &amp; Python</span>
              <span aria-hidden="true" className="text-cyan-500/60">·</span>
              <span className="font-mono text-cyan-400/80">00100</span>
              <span aria-hidden="true" className="text-cyan-500/60">·</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
