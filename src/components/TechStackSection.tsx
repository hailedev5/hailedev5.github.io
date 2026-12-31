import { useState } from 'react';
import { ScrollReveal } from './ScrollReveal';
import { TECH_STACK, TechItem, TechLogo } from './TechLogos';

type FilterTab = 'All' | TechItem['category'];

const FILTER_TABS: FilterTab[] = ['All', 'Languages', 'Backend & Data', 'Frameworks & AI'];

export function TechStackSection() {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');

  const filtered =
    activeTab === 'All' ? TECH_STACK : TECH_STACK.filter((item) => item.category === activeTab);

  return (
    <section id="stack" className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal variant="up">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-cyan-300">02. Technical Toolkit</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0faff] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Languages, Databases &amp; Frameworks
            </h2>
            <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#95b9cb] sm:text-base">
              Hover any technology to explore the core stack I use to ship full-stack software,
              clean APIs, and AI-powered applications.
            </p>
          </div>

          {/* Interactive filter segmented buttons */}
          <div
            role="tablist"
            aria-label="Filter technologies by category"
            className="flex flex-wrap items-center gap-1 self-start rounded-xl border border-[#13365a] bg-[#051121]/85 p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-cyan-400/18 text-cyan-200 ring-1 ring-inset ring-cyan-400/40'
                      : 'text-[#89aec1] hover:text-[#e6f6fc]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
        </ScrollReveal>

        {/* Gridded hover-animated cyan dark themed SVG logo grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((tech, idx) => (
            <ScrollReveal key={tech.id} variant="zoom" delay={(idx % 4) * 55}>
            <div
              className="spotlight-card group relative h-full overflow-hidden rounded-2xl border border-[#13365a] bg-[#061426]/80 p-5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 hover:border-cyan-400/55 hover:bg-[#0a233f]/90"
            >
              {/* Subtle top sheen on hover */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                style={{
                  background: `linear-gradient(90deg, transparent, ${tech.accentHex}, transparent)`,
                }}
              />

              <div className="flex items-start justify-between">
                <div className="flex h-13 w-13 items-center justify-center rounded-xl border border-[#164068] bg-[#030b19] transition-transform duration-200 group-hover:scale-110 group-hover:border-cyan-400/45">
                  <TechLogo id={tech.id} className="h-9 w-9" />
                </div>
                <span className="font-mono text-[11px] text-[#5c869c] transition-colors group-hover:text-cyan-400">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-4 font-display text-base font-semibold text-[#eaf8fe] transition-colors group-hover:text-cyan-200">
                {tech.name}
              </h3>

              <p className="mt-1 text-xs text-[#83a9bd]">
                {tech.detail}
                <span className="mx-1.5 text-[#2d5a70]" aria-hidden="true">
                  ·
                </span>
                {tech.category}
              </p>
            </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
