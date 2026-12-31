import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Send,
  Trash2,
} from 'lucide-react';
import { FormEvent, useEffect, useMemo, useState } from 'react';
import { ContactIconType, ContactLogo } from './ContactLogos';
import { SERVICE_PACKAGES } from './ServicesSection';
import { ScrollReveal } from './ScrollReveal';

interface ContactMethod {
  id: string;
  label: string;
  handle: string;
  href: string;
  copyValue: string;
  type: ContactIconType;
  borderClass: string;
  hoverBorderClass: string;
  description: string;
  external: boolean;
}

const CONTACT_METHODS: ContactMethod[] = [
  {
    id: 'email',
    label: 'Email',
    handle: 'hailedev5@gmail.com',
    href: 'mailto:hailedev5@gmail.com',
    copyValue: 'hailedev5@gmail.com',
    type: 'email',
    description: 'Direct project briefs & inquiries',
    borderClass: 'border-cyan-400/45',
    hoverBorderClass: 'hover:border-cyan-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.16)]',
    external: false,
  },
  {
    id: 'phone',
    label: 'Phone',
    handle: '+251955167878',
    href: 'tel:+251955167878',
    copyValue: '+251955167878',
    type: 'phone',
    description: 'Direct call or SMS in Ethiopia',
    borderClass: 'border-indigo-400/45',
    hoverBorderClass: 'hover:border-indigo-300 hover:shadow-[0_0_24px_rgba(129,140,248,0.16)]',
    external: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/hailedev5',
    href: 'https://github.com/hailedev5',
    copyValue: 'https://github.com/hailedev5',
    type: 'github',
    description: 'Open-source code & repositories',
    borderClass: 'border-sky-400/45',
    hoverBorderClass: 'hover:border-sky-300 hover:shadow-[0_0_24px_rgba(56,189,248,0.16)]',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/hailedev5',
    href: 'https://www.linkedin.com/in/hailedev5',
    copyValue: 'https://www.linkedin.com/in/hailedev5',
    type: 'linkedin',
    description: 'Professional network & collaborations',
    borderClass: 'border-blue-400/45',
    hoverBorderClass: 'hover:border-blue-300 hover:shadow-[0_0_24px_rgba(96,165,250,0.16)]',
    external: true,
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: '@hailedev5',
    href: 'https://t.me/hailedev5',
    copyValue: 'https://t.me/hailedev5',
    type: 'telegram',
    description: 'Fast real-time messaging & quotes',
    borderClass: 'border-sky-400/50',
    hoverBorderClass: 'hover:border-sky-300 hover:shadow-[0_0_24px_rgba(56,189,248,0.22)]',
    external: true,
  },
  {
    id: 'channel',
    label: 'Telegram Channel',
    handle: '@haile_software',
    href: 'https://t.me/haile_software',
    copyValue: 'https://t.me/haile_software',
    type: 'channel',
    description: 'Software releases, updates & notes',
    borderClass: 'border-cyan-300/50',
    hoverBorderClass: 'hover:border-cyan-200 hover:shadow-[0_0_24px_rgba(34,211,238,0.22)]',
    external: true,
  },
];

interface Addon {
  id: string;
  label: string;
  priceEtb: number;
}

const ADDONS: Addon[] = [
  { id: 'ui', label: 'Extra UI Polish & Animations', priceEtb: 500 },
  { id: 'db', label: 'Database & Authentication', priceEtb: 800 },
  { id: 'ai', label: 'AI / LLM Feature Integration', priceEtb: 1200 },
  { id: 'deploy', label: 'Cloud Deploy & SEO', priceEtb: 400 },
];

type TimelineId = 'standard' | 'priority' | 'express';

const TIMELINES: { id: TimelineId; label: string; note: string; multiplier: number }[] = [
  { id: 'standard', label: 'Standard', note: 'Regular pace', multiplier: 1 },
  { id: 'priority', label: 'Priority (+25%)', note: 'Faster delivery', multiplier: 1.25 },
  { id: 'express', label: 'Express (+50%)', note: 'Urgent build', multiplier: 1.5 },
];

interface SavedRequest {
  id: string;
  name: string;
  service: string;
  estimateEtb: number;
  timeline: string;
  createdAt: string;
}

const STORAGE_KEY = 'hailedev5_project_requests_v1';

interface ContactSectionProps {
  selectedServiceId: string;
  onSelectService: (id: string) => void;
}

export function ContactSection({ selectedServiceId, onSelectService }: ContactSectionProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedBrief, setCopiedBrief] = useState(false);

  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [details, setDetails] = useState('');
  const [timeline, setTimeline] = useState<TimelineId>('standard');
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [submittedState, setSubmittedState] = useState<{
    summary: string;
    estimateEtb: number;
  } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [recentRequests, setRecentRequests] = useState<SavedRequest[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setRecentRequests(parsed.slice(0, 4));
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const currentService =
    SERVICE_PACKAGES.find((pkg) => pkg.id === selectedServiceId) ?? SERVICE_PACKAGES[0];
  const currentTimeline = TIMELINES.find((t) => t.id === timeline) ?? TIMELINES[0];

  const estimateEtb = useMemo(() => {
    const addonTotal = selectedAddons.reduce((sum, id) => {
      const addon = ADDONS.find((a) => a.id === id);
      return sum + (addon ? addon.priceEtb : 0);
    }, 0);
    const raw = (currentService.basePriceEtb + addonTotal) * currentTimeline.multiplier;
    return Math.max(3000, Math.round(raw / 50) * 50);
  }, [currentService, selectedAddons, currentTimeline]);

  const addonNames = useMemo(
    () =>
      selectedAddons
        .map((id) => ADDONS.find((a) => a.id === id)?.label)
        .filter((label): label is string => Boolean(label)),
    [selectedAddons]
  );

  const formattedBrief = useMemo(() => {
    return [
      `Hello Hailemariam, I'd like to request a project:`,
      `- Name: ${name.trim() || 'Not provided'}`,
      `- Contact: ${contactInfo.trim() || 'Not provided'}`,
      `- Service: ${currentService.name}`,
      `- Timeline: ${currentTimeline.label}`,
      `- Add-ons: ${addonNames.length > 0 ? addonNames.join(', ') : 'None'}`,
      `- Estimated Budget: ${estimateEtb.toLocaleString()} ETB`,
      `- Details: ${details.trim() || 'Will share full requirements in chat.'}`,
    ].join('\n');
  }, [name, contactInfo, currentService, currentTimeline, addonNames, estimateEtb, details]);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback ignored cleanly
    }
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 1800);
    } catch {
      // Ignore
    }
  };

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (!name.trim() || !contactInfo.trim() || !details.trim()) {
      setFormError('Please fill in your name, email or Telegram handle, and project details.');
      return;
    }

    const entry: SavedRequest = {
      id: `${Date.now()}`,
      name: name.trim(),
      service: currentService.name,
      estimateEtb,
      timeline: currentTimeline.label,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    };

    const nextRequests = [entry, ...recentRequests].slice(0, 4);
    setRecentRequests(nextRequests);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextRequests));
    } catch {
      // Ignore
    }

    setSubmittedState({
      summary: formattedBrief,
      estimateEtb,
    });
  };

  const clearHistory = () => {
    setRecentRequests([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const mailtoUrl = `mailto:hailedev5@gmail.com?subject=${encodeURIComponent(
    `Project Request: ${currentService.name} (~${estimateEtb.toLocaleString()} ETB)`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  return (
    <section id="contact" className="relative z-10 border-t border-[#13365a]/60 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <ScrollReveal variant="up">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-cyan-300">06. Connect &amp; Hire</p>
            <h2
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f0faff] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Contact Methods &amp; Project Requests
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#95b9cb] sm:text-base">
              Reach out directly on any platform below, or send a real-time web or app development
              request starting from 3,000 ETB.
            </p>
          </div>
        </ScrollReveal>

        {/* Multi-theme colored border contact cards with dark cyan real logos */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CONTACT_METHODS.map((method, idx) => {
            const isCopied = copiedId === method.id;
            return (
              <ScrollReveal key={method.id} variant="zoom" delay={(idx % 3) * 60} className="h-full">
                <div
                  className={`spotlight-card group flex h-full flex-col justify-between rounded-2xl border bg-[#061426]/82 p-5 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 ${method.borderClass} ${method.hoverBorderClass}`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#164068] bg-[#030b19]">
                      <ContactLogo type={method.type} className="h-6 w-6" />
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(method.id, method.copyValue)}
                      aria-label={`Copy ${method.label}`}
                      className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#153d63] px-2.5 text-[11px] font-medium text-[#8fb4c7] transition-colors hover:border-cyan-400/55 hover:text-cyan-200"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3 w-3 text-cyan-300" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <div className="mt-4">
                    <h3 className="font-display text-base font-semibold text-[#eefafe]">
                      {method.label}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#86acc0]">{method.description}</p>
                  </div>

                  <a
                    href={method.href}
                    target={method.external ? '_blank' : undefined}
                    rel={method.external ? 'noopener noreferrer' : undefined}
                    className="mt-4 inline-flex items-center justify-between gap-2 border-t border-[#113050] pt-3 font-mono text-xs text-cyan-300 transition-colors hover:text-cyan-200"
                  >
                    <span className="truncate">{method.handle}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Contact Form & Real-Time ETB Estimator */}
        <ScrollReveal variant="up" delay={100}>
          <div
            id="request-form"
            className="mt-12 grid grid-cols-1 gap-8 rounded-2xl border border-[#174570] bg-[#061426]/88 p-6 backdrop-blur-sm sm:p-8 lg:grid-cols-12"
          >
          {/* Left: Interactive Estimator & Brief Form */}
          <form
            name="project-request"
            onSubmit={handleSubmit}
            className="space-y-5 lg:col-span-7"
          >

            <div>
              <h3 className="font-display text-2xl font-bold text-[#f0faff]">
                Request a Web or App Build
              </h3>
              <p className="mt-1 text-sm text-[#8fb4c7]">
                Customize your scope to see a live ETB estimate starting from 3,000 ETB.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="req-name" className="mb-1.5 block text-xs font-medium text-[#c5e4f2]">
                  Your Name
                </label>
                <input
                  id="req-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Abebe Kebede"
                  className="min-h-[44px] w-full rounded-lg border border-[#184672] bg-[#030b19] px-3.5 text-sm text-[#eefafe] placeholder:text-[#4e778d] focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="req-contact" className="mb-1.5 block text-xs font-medium text-[#c5e4f2]">
                  Email or Telegram (@username)
                </label>
                <input
                  id="req-contact"
                  name="contact"
                  type="text"
                  required
                  value={contactInfo}
                  onChange={(e) => setContactInfo(e.target.value)}
                  placeholder="you@example.com or @handle"
                  className="min-h-[44px] w-full rounded-lg border border-[#184672] bg-[#030b19] px-3.5 text-sm text-[#eefafe] placeholder:text-[#4e778d] focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="req-service" className="mb-1.5 block text-xs font-medium text-[#c5e4f2]">
                  Project Type
                </label>
                <select
                  id="req-service"
                  name="service"
                  value={selectedServiceId}
                  onChange={(e) => onSelectService(e.target.value)}
                  className="min-h-[44px] w-full rounded-lg border border-[#184672] bg-[#030b19] px-3.5 text-sm text-[#eefafe] focus:border-cyan-400 focus:outline-none"
                >
                  {SERVICE_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.id}>
                      {pkg.name} ({pkg.basePriceEtb.toLocaleString()} ETB)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="req-timeline" className="mb-1.5 block text-xs font-medium text-[#c5e4f2]">
                  Delivery Speed
                </label>
                <select
                  id="req-timeline"
                  name="timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value as TimelineId)}
                  className="min-h-[44px] w-full rounded-lg border border-[#184672] bg-[#030b19] px-3.5 text-sm text-[#eefafe] focus:border-cyan-400 focus:outline-none"
                >
                  {TIMELINES.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label} — {t.note}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-[#c5e4f2]">Optional Add-ons</p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {ADDONS.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      aria-pressed={checked}
                      className={`flex min-h-[42px] items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                        checked
                          ? 'border-cyan-400/70 bg-cyan-400/14 text-cyan-100'
                          : 'border-[#153d63] bg-[#030b19] text-[#9ec2d4] hover:border-cyan-400/40'
                      }`}
                    >
                      <span className="truncate">{addon.label}</span>
                      <span className="shrink-0 font-mono text-[11px] text-cyan-300 tabular-nums">
                        +{addon.priceEtb.toLocaleString()}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="req-details" className="mb-1.5 block text-xs font-medium text-[#c5e4f2]">
                Project Details
              </label>
              <textarea
                id="req-details"
                name="details"
                rows={4}
                required
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Tell me what you want to build, your main features, and any reference links..."
                className="w-full rounded-lg border border-[#184672] bg-[#030b19] px-3.5 py-2.5 text-sm text-[#eefafe] placeholder:text-[#4e778d] focus:border-cyan-400 focus:outline-none"
              />
            </div>

            {formError && (
              <p role="alert" className="text-xs font-medium text-amber-300">
                {formError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="btn-sheen inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-cyan-400 px-6 py-2.5 text-sm font-semibold text-[#020d1a] transition-colors hover:bg-cyan-300"
              >
                <Send className="h-4 w-4" />
                Submit Request
              </button>

              <a
                href={mailtoUrl}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#1b4f80] px-4 py-2.5 text-sm font-medium text-[#d5eef9] transition-colors hover:border-cyan-400/60 hover:text-cyan-200"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                Email Directly
              </a>
            </div>

            {submittedState && (
              <div
                role="status"
                className="rounded-xl border border-cyan-400/45 bg-cyan-400/10 p-4 text-sm text-[#e6f6fc]"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                  <div className="min-w-0">
                    <p className="font-semibold text-cyan-200">
                      Request ready — Estimated {submittedState.estimateEtb.toLocaleString()} ETB
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#b7dce9]">
                      Your brief is saved locally. Send it directly to Hailemariam via Telegram or
                      Email for a fast reply.
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href="https://t.me/hailedev5"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md bg-cyan-400 px-3 py-1.5 text-xs font-semibold text-[#020d1a] hover:bg-cyan-300"
                      >
                        Open Telegram @hailedev5
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyBrief}
                        className="inline-flex items-center gap-1.5 rounded-md border border-cyan-400/40 px-3 py-1.5 text-xs font-medium text-cyan-200 hover:border-cyan-300"
                      >
                        {copiedBrief ? 'Brief Copied' : 'Copy Brief'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </form>

          {/* Right: Live ETB Summary Panel */}
          <aside className="flex flex-col justify-between border-t border-[#13365a] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="text-xs font-medium text-cyan-300">Live Estimate</p>
              <p className="mt-2 font-display text-4xl font-bold tracking-tight text-[#f0faff] tabular-nums sm:text-5xl">
                {estimateEtb.toLocaleString()}
                <span className="ml-2 text-lg font-semibold text-cyan-300">ETB</span>
              </p>
              <p className="mt-1 text-xs text-[#83a9bd]">
                Starting rate 3,000 ETB · Final quote confirmed after brief review
              </p>

              <dl className="mt-6 space-y-3 border-y border-[#13365a] py-5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#8cb2c6]">Selected Service</dt>
                  <dd className="text-right font-medium text-[#e6f6fc]">{currentService.name}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#8cb2c6]">Base Rate</dt>
                  <dd className="font-mono text-[#c5e5f3] tabular-nums">
                    {currentService.basePriceEtb.toLocaleString()} ETB
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#8cb2c6]">Add-ons</dt>
                  <dd className="font-mono text-[#c5e5f3] tabular-nums">
                    {selectedAddons.length > 0
                      ? `+${selectedAddons
                          .reduce(
                            (sum, id) => sum + (ADDONS.find((a) => a.id === id)?.priceEtb ?? 0),
                            0
                          )
                          .toLocaleString()} ETB`
                      : '0 ETB'}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <dt className="text-[#8cb2c6]">Timeline</dt>
                  <dd className="text-[#c5e5f3]">{currentTimeline.label}</dd>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href="https://t.me/hailedev5"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCopyBrief}
                  className="inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-sky-400/50 bg-[#06192e] px-4 py-2 text-xs font-semibold text-sky-200 transition-colors hover:border-sky-300"
                >
                  <ContactLogo type="telegram" className="h-4 w-4" />
                  Copy &amp; Message @hailedev5
                </a>
                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[#184672] px-3.5 py-2 text-xs font-medium text-[#b9dae8] transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                >
                  {copiedBrief ? <Check className="h-3.5 w-3.5 text-cyan-300" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedBrief ? 'Copied' : 'Copy Brief'}
                </button>
              </div>
            </div>

            {recentRequests.length > 0 && (
              <div className="mt-8 border-t border-[#13365a] pt-5">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-medium text-[#9ec2d4]">Recent Drafted Requests</p>
                  <button
                    type="button"
                    onClick={clearHistory}
                    className="inline-flex items-center gap-1 text-[11px] text-[#779db1] transition-colors hover:text-cyan-300"
                  >
                    <Trash2 className="h-3 w-3" />
                    Clear
                  </button>
                </div>
                <ul className="mt-3 space-y-2">
                  {recentRequests.map((req) => (
                    <li
                      key={req.id}
                      className="flex items-center justify-between gap-3 text-xs text-[#9ac0d2]"
                    >
                      <span className="truncate">
                        {req.service}
                        <span className="mx-1.5 text-[#305e75]" aria-hidden="true">
                          ·
                        </span>
                        {req.createdAt}
                      </span>
                      <span className="shrink-0 font-mono text-cyan-300 tabular-nums">
                        {req.estimateEtb.toLocaleString()} ETB
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
