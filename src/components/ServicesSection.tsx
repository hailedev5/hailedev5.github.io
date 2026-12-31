import { ArrowRight, Check } from 'lucide-react';
import { ScrollReveal } from './ScrollReveal';

export interface ServicePackage {
  id: string;
  name: string;
  basePriceEtb: number;
  delivery: string;
  summary: string;
  includes: string[];
}

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'website',
    name: 'Portfolio & Landing Website',
    basePriceEtb: 3000,
    delivery: '2–4 days',
    summary: 'Fast, responsive single-page or multi-section site ready for fast cloud hosting.',
    includes: [
      'Responsive mobile & desktop UI',
      'Clean semantic HTML & Tailwind CSS',
      'Production deployment configuration',
    ],
  },
  {
    id: 'fullstack',
    name: 'Full-Stack Web Application',
    basePriceEtb: 5500,
    delivery: '1–2 weeks',
    summary: 'End-to-end web app with database persistence, REST APIs, and modern frontend.',
    includes: [
      'React & TypeScript frontend',
      'Node.js or Python backend API',
      'PostgreSQL or MongoDB schema',
    ],
  },
  {
    id: 'mobile',
    name: 'App Development',
    basePriceEtb: 8000,
    delivery: '2–3 weeks',
    summary: 'Mobile-first and cross-platform app experiences built for smooth touch usage.',
    includes: [
      'Installable PWA or cross-platform UI',
      'Offline-friendly state handling',
      'Clean component architecture',
    ],
  },
  {
    id: 'ai',
    name: 'AI, ML & LLM Integration',
    basePriceEtb: 6500,
    delivery: '1–2 weeks',
    summary: 'Smart workflows, model pipelines, chatbots, and LLM-backed web features.',
    includes: [
      'Python ML / DL backend integration',
      'Structured LLM prompt & API flows',
      'Clean evaluation & error handling',
    ],
  },
];

interface ServicesSectionProps {
  selectedServiceId: string;
  onSelectService: (id: string) => void;
}

export function ServicesSection({ selectedServiceId, onSelectService }: ServicesSectionProps) {
  const handleChoose = (id: string) => {
    onSelectService(id);
    const contactEl = document.getElementById('request-form');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="relative z-10 border-t border-[#13365a]/60 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal variant="up">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-300">05. Development Services</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0faff] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Web &amp; App Development Starting at 3,000 ETB
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#95b9cb] sm:text-base">
              Transparent Ethiopian Birr (ETB) starting rates for students, creators, startups, and
              businesses. Select any service to calculate your real-time estimate below.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {SERVICE_PACKAGES.map((pkg, idx) => {
            const isSelected = selectedServiceId === pkg.id;
            return (
              <ScrollReveal key={pkg.id} variant="zoom" delay={idx * 65} className="h-full">
                <div
                  className={`spotlight-card flex h-full flex-col justify-between rounded-2xl border p-6 backdrop-blur-sm transition-all duration-200 ${
                    isSelected
                      ? 'border-cyan-400/75 bg-[#092542]/90'
                      : 'border-[#13365a] bg-[#061426]/82 hover:border-cyan-400/45'
                  }`}
                >
                  <div>
                    <p className="text-xs text-[#83a9bd]">
                      {String(idx + 1).padStart(2, '0')}. {pkg.delivery}
                    </p>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[#f0faff]">
                      {pkg.name}
                    </h3>
                    <p className="mt-3 font-display text-2xl font-bold text-cyan-300 tabular-nums">
                      From {pkg.basePriceEtb.toLocaleString()} ETB
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#92b6c8]">{pkg.summary}</p>

                    <ul className="mt-5 space-y-2 border-t border-[#102e4d] pt-4 text-xs text-[#bddce9]">
                      {pkg.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleChoose(pkg.id)}
                    className={`mt-6 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'btn-sheen bg-cyan-400 text-[#020d1a] hover:bg-cyan-300'
                        : 'border border-[#1b4f80] bg-[#081c33] text-[#d5eef9] hover:border-cyan-400/60 hover:text-cyan-200'
                    }`}
                  >
                    {isSelected ? 'Selected in Estimator' : 'Select Package'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
