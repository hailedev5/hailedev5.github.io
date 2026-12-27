import { Cpu, Layers, Rocket, ShieldCheck } from 'lucide-react';
import { getCurrentAge } from '../utils/age';
import { AddisLocalClock } from './ModernWidgets';

const WORKFLOW_STEPS = [
  {
    index: '01',
    title: 'Scope & Architecture',
    detail: 'Clarify goals, user flows, data model, and deliverables before writing a single line of code.',
    icon: Layers,
  },
  {
    index: '02',
    title: 'Clean Full-Stack Build',
    detail: 'Craft modular TypeScript, React, Node.js, or Python systems with PostgreSQL and MongoDB foundations.',
    icon: ShieldCheck,
  },
  {
    index: '03',
    title: 'AI & Performance Polish',
    detail: 'Integrate smart ML/LLM workflows where they add real value, then tune responsiveness and speed.',
    icon: Cpu,
  },
  {
    index: '04',
    title: 'Deploy & Handover',
    detail: 'Ship production-ready builds with clean documentation, SEO basics, and direct post-launch support.',
    icon: Rocket,
  },
];

const MILESTONES = [
  {
    date: 'Sep 2026',
    title: 'HTML Course Certificate — Codeliber',
    note: 'Completed semantic HTML5, accessible forms, media, and modern document structure fundamentals.',
  },
  {
    date: 'Sep 2025',
    title: 'AI Fundamentals Nanodegree — Udacity',
    note: 'Verified certificate under the 5 Million Ethiopian Coders Initiative with Accenture & MiNT.',
  },
  {
    date: 'Ongoing',
    title: 'Full-Stack, AI/ML & LLM Engineering',
    note: 'Building and shipping 5+ open-source and client-ready web and app projects from Addis Ababa.',
  },
];

export function AboutProcessSection() {
  const age = getCurrentAge();

  return (
    <section id="about" className="relative z-10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Story & Engineering Principles */}
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-cyan-300">01. About &amp; Journey</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0faff] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Young Engineer, Disciplined Code
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#9ac0da] sm:text-base">
              I’m Hailemariam Tesfaye, a {age}-year-old software developer based in Addis Ababa,
              Ethiopia. I focus on readable architecture, fast interfaces, and practical AI/ML
              engineering — turning ideas into dependable web and mobile software that ships cleanly.
            </p>

            {/* Real Verified Timeline */}
            <div className="mt-8 border-t border-[#13365a] pt-6">
              <p className="text-xs font-medium tracking-wide text-cyan-300">
                Key Milestones
              </p>
              <ol className="mt-4 space-y-5">
                {MILESTONES.map((item) => (
                  <li key={item.title} className="grid grid-cols-[4.75rem_1fr] gap-4">
                    <span className="font-mono text-xs text-[#6fa0c4] tabular-nums">
                      {item.date}
                    </span>
                    <div>
                      <p className="font-display text-sm font-semibold text-[#eaf7ff]">
                        {item.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#8bb4d4]">
                        {item.note}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <AddisLocalClock />
          </div>

          {/* Right: Modern 2x2 How I Build Bento Grid */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WORKFLOW_STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.index}
                    className="spotlight-card group rounded-2xl border border-[#13365a] bg-[#061426]/85 p-6 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/55"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#164068] bg-[#030b19] text-cyan-300 transition-transform duration-200 group-hover:scale-105 group-hover:border-cyan-400/50">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs text-[#5d8fb5] transition-colors group-hover:text-cyan-300">
                        {step.index}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-[#f0faff]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#8eb6d6]">
                      {step.detail}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quiet availability callout line */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#174570] bg-[#051122]/85 px-6 py-4 text-xs text-[#a5cbe6]">
              <span>
                Available for freelance websites, full-stack web apps, and AI/ML prototypes.
              </span>
              <a
                href="#contact"
                className="shrink-0 font-semibold text-cyan-300 underline-offset-4 hover:underline"
              >
                Start from 1,000 ETB →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
