import { Award, CheckCircle2, ExternalLink, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ScrollReveal } from './ScrollReveal';

export interface CertificateItem {
  id: string;
  title: string;
  programType: string;
  issuer: string;
  awardedTo: string;
  issuedDate: string;
  signatory: string;
  imagePath: string;
  imageAlt: string;
  summary: string;
  credentialId?: string;
  verifyUrl?: string;
  verifyLabel?: string;
  skills: string[];
  borderAccent: string;
}

const CERTIFICATES: CertificateItem[] = [
  {
    id: 'udacity-ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    programType: 'Verified Certificate of Nanodegree Program Completion',
    issuer: 'Udacity (Part of Accenture) · 5 Million Ethiopian Coders Initiative',
    awardedTo: 'Hailemariam Tesfaye',
    issuedDate: 'September 1, 2025',
    signatory: 'Kai Roemmelt, CEO, Udacity',
    imagePath: `${import.meta.env.BASE_URL}assets/aistudio/udacitycerti_3a178489.jpg`,
    imageAlt:
      'Udacity Verified Certificate of Nanodegree Program Completion in Artificial Intelligence Fundamentals awarded to Hailemariam Tesfaye on September 1, 2025',
    summary:
      'Completed the verified Artificial Intelligence Fundamentals program delivered by Udacity in partnership with the Ministry of Labor and Skills, MiNT, and the UAE Government Experience Exchange Office under the 5 Million Ethiopian Coders Initiative.',
    credentialId: 'e8633726-780a-11f0-8d36-1735a28e478d',
    verifyUrl: 'https://www.udacity.com/certificate/e/e8633726-780a-11f0-8d36-1735a28e478d',
    verifyLabel: 'Udacity',
    skills: ['Artificial Intelligence', 'Machine Learning Concepts', 'Prompt & Model Basics', 'Ethical AI'],
    borderAccent: 'border-cyan-400/45 hover:border-cyan-300',
  },
  {
    id: 'codeliber-html',
    title: 'HTML Course Completion',
    programType: 'Certificate of Completion',
    issuer: 'Codeliber · Learn HTML Mobile Application',
    awardedTo: 'Hailemariam (hailemariam)',
    issuedDate: 'September 1, 2026',
    signatory: 'Codeliber Founder',
    imagePath: `${import.meta.env.BASE_URL}assets/aistudio/codeliber_342dd2ef.png`,
    imageAlt:
      'Codeliber Certificate of Completion for the HTML course awarded to hailemariam on Sep 01 2026',
    summary:
      'Successfully completed the comprehensive HTML5 curriculum on Codeliber’s Learn HTML application, covering semantic document structure, accessible markup, media embedding, and clean web page foundations.',
    credentialId: 'mtilvn9m3uyq7',
    verifyUrl: 'https://codeliber.com/certificates/mtilvn9m3uyq7',
    verifyLabel: 'Codeliber',
    skills: ['HTML5', 'Semantic Markup', 'Forms & Media', 'Web Accessibility'],
    borderAccent: 'border-sky-400/45 hover:border-sky-300',
  },
];

export function CertificatesSection() {
  const [selected, setSelected] = useState<CertificateItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selected) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selected]);

  return (
    <section id="certificates" className="relative z-10 border-t border-[#13365a]/60 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal variant="up">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-300">04. Verified Credentials</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0faff] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Certificates &amp; Achievements
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#95b9cb] sm:text-base">
              Recognized program completions in Artificial Intelligence and Web Engineering. Click any
              certificate to inspect it at full resolution.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {CERTIFICATES.map((cert, idx) => {
            const imgError = failedImages[cert.id];
            return (
              <ScrollReveal
                key={cert.id}
                variant={idx === 0 ? 'left' : 'right'}
                delay={idx * 90}
                className="h-full"
              >
                <article
                  className={`spotlight-card group flex h-full flex-col overflow-hidden rounded-2xl border bg-[#061426]/85 backdrop-blur-sm transition-all duration-200 hover:-translate-y-1 ${cert.borderAccent}`}
                >
                  {/* Certificate Preview Frame */}
                  <button
                    type="button"
                    onClick={() => setSelected(cert)}
                    aria-label={`View full ${cert.title} certificate`}
                    className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#13365a] bg-[#030a16] text-left focus-visible:outline-offset-[-2px]"
                  >
                    {!imgError ? (
                      <img
                        src={cert.imagePath}
                        alt={cert.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [cert.id]: true }))
                        }
                        className="h-full w-full object-contain bg-[#f8fafc] p-2 transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#061c36] to-[#0b2e52] p-6 text-center">
                        <Award className="h-10 w-10 text-cyan-400" />
                        <p className="mt-3 font-display text-lg font-semibold text-[#e6f6fc]">
                          {cert.title}
                        </p>
                      </div>
                    )}

                    {/* Hover scrim affordance */}
                    <div className="pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-[#030914]/75 via-transparent to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#030b19]/90 px-3 py-1.5 text-xs font-medium text-cyan-200 ring-1 ring-cyan-400/40">
                        <Maximize2 className="h-3.5 w-3.5" />
                        View Full Certificate
                      </span>
                    </div>
                  </button>

                  {/* Detailed Metadata */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-xs text-cyan-300">
                        {cert.issuedDate}
                        <span className="mx-1.5 text-[#2d5a70]" aria-hidden="true">
                          ·
                        </span>
                        {cert.programType}
                      </p>

                      <h3 className="mt-2 font-display text-xl font-bold text-[#f0faff]">
                        {cert.title}
                      </h3>

                      <p className="mt-1 text-xs font-medium text-[#b8d8e6]">{cert.issuer}</p>

                      <p className="mt-3 text-sm leading-relaxed text-[#94b8ca]">{cert.summary}</p>

                      <dl className="mt-5 space-y-2 border-t border-[#113050] pt-4 text-xs">
                        <div className="flex items-start justify-between gap-4">
                          <dt className="shrink-0 text-[#7ea6ba]">Awarded To</dt>
                          <dd className="text-right font-medium text-[#e6f6fc]">{cert.awardedTo}</dd>
                        </div>
                        <div className="flex items-start justify-between gap-4">
                          <dt className="shrink-0 text-[#7ea6ba]">Signed By</dt>
                          <dd className="text-right text-[#cfeaf6]">{cert.signatory}</dd>
                        </div>
                        {cert.credentialId && (
                          <div className="flex items-start justify-between gap-4">
                            <dt className="shrink-0 text-[#7ea6ba]">Credential ID</dt>
                            <dd className="truncate font-mono text-[11px] text-cyan-300">
                              {cert.credentialId}
                            </dd>
                          </div>
                        )}
                      </dl>

                      <p className="mt-4 text-xs text-[#83a9bd]">
                        Focus: {cert.skills.join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => setSelected(cert)}
                        className="btn-sheen inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-xs font-semibold text-[#020d1a] transition-colors hover:bg-cyan-300"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                        Inspect Certificate
                      </button>

                      {cert.verifyUrl && (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#194875] px-4 py-2 text-xs font-medium text-cyan-200 transition-colors hover:border-cyan-400/60"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                          Verify on {cert.verifyLabel ?? 'Issuer'}
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Certificate Lightbox Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-lightbox-title"
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#020609]/88 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#1d588e] bg-[#061529] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#13365a] px-6 py-4">
              <div className="min-w-0">
                <p className="text-xs text-cyan-300">
                  {selected.issuedDate}
                  <span className="mx-1.5 text-[#2d5a70]" aria-hidden="true">
                    ·
                  </span>
                  {selected.issuer}
                </p>
                <h3
                  id="certificate-lightbox-title"
                  className="mt-1 truncate font-display text-lg font-bold text-[#f0faff] sm:text-xl"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close certificate preview"
                onClick={() => setSelected(null)}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#194875] text-[#9ec2d4] transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-[#030914] p-4 sm:p-6">
              <img
                src={selected.imagePath}
                alt={selected.imageAlt}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[62vh] w-auto rounded-lg bg-white object-contain shadow-xl"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#13365a] px-6 py-4 text-xs text-[#9ac0d2]">
              <span>
                Awarded to <strong className="text-[#eaf8fe]">{selected.awardedTo}</strong>
                <span className="mx-1.5 text-[#2d5a70]" aria-hidden="true">
                  ·
                </span>
                Signed by {selected.signatory}
              </span>
              {selected.verifyUrl && (
                <a
                  href={selected.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:underline"
                >
                  Confirm on {selected.verifyLabel ?? 'Issuer'}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
