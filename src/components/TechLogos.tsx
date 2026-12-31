export interface TechItem {
  id: string;
  name: string;
  category: 'Languages' | 'Backend & Data' | 'Frameworks & AI';
  detail: string;
  accentHex: string;
}

export const TECH_STACK: TechItem[] = [
  { id: 'html', name: 'HTML5', category: 'Languages', detail: 'Semantic markup', accentHex: '#38bdf8' },
  { id: 'css', name: 'CSS3', category: 'Languages', detail: 'Modern layouts', accentHex: '#22d3ee' },
  { id: 'js', name: 'JavaScript', category: 'Languages', detail: 'ES2024 & async', accentHex: '#67e8f9' },
  { id: 'ts', name: 'TypeScript', category: 'Languages', detail: 'Type-safe systems', accentHex: '#0ea5e9' },
  { id: 'python', name: 'Python', category: 'Languages', detail: 'AI, ML & APIs', accentHex: '#38bdf8' },
  { id: 'markdown', name: 'Markdown', category: 'Languages', detail: 'Clean docs', accentHex: '#94d5e8' },
  { id: 'node', name: 'Node.js', category: 'Backend & Data', detail: 'Runtime & REST', accentHex: '#38bdf8' },
  { id: 'postgres', name: 'PostgreSQL', category: 'Backend & Data', detail: 'Relational SQL', accentHex: '#38bdf8' },
  { id: 'mongodb', name: 'MongoDB', category: 'Backend & Data', detail: 'Document NoSQL', accentHex: '#0ea5e9' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frameworks & AI', detail: 'Design systems', accentHex: '#22d3ee' },
  { id: 'react', name: 'React', category: 'Frameworks & AI', detail: 'Interactive UI', accentHex: '#67e8f9' },
  { id: 'pytorch', name: 'AI / ML / DL', category: 'Frameworks & AI', detail: 'LLMs & neural nets', accentHex: '#06b6d4' },
];

const LOGO_MOTION_MAP: Record<string, { cls: string; delay: string }> = {
  html: { cls: 'logo-anim-float', delay: '0s' },
  css: { cls: 'logo-anim-float', delay: '0.35s' },
  js: { cls: 'logo-anim-tilt', delay: '0.2s' },
  ts: { cls: 'logo-anim-tilt', delay: '0.7s' },
  python: { cls: 'logo-anim-float', delay: '0.5s' },
  markdown: { cls: 'logo-anim-pulse', delay: '0.4s' },
  node: { cls: 'logo-anim-tilt', delay: '0.9s' },
  postgres: { cls: 'logo-anim-float', delay: '0.6s' },
  mongodb: { cls: 'logo-anim-tilt', delay: '0.3s' },
  tailwind: { cls: 'logo-anim-wave', delay: '0.1s' },
  react: { cls: 'logo-anim-atom', delay: '0s' },
  pytorch: { cls: 'logo-anim-pulse', delay: '0.25s' },
};

export function TechLogo({ id, className = 'h-9 w-9' }: { id: string; className?: string }) {
  const motion = LOGO_MOTION_MAP[id] ?? { cls: 'logo-anim-float', delay: '0s' };
  const wrapClass = `inline-flex items-center justify-center ${motion.cls}`;
  const wrapStyle = { animationDelay: motion.delay };

  let svg;
  switch (id) {
    case 'html':
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path d="M8 6l3 33 13 4 13-4 3-33H8z" fill="#082542" stroke="#22d3ee" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M24 9v31l10.2-3.1 2.4-27.9H24z" fill="#22d3ee" fillOpacity="0.14" />
          <path d="M14.5 14h19l-.6 5H19.8l.5 5h12.1l-1 10.5L24 37l-7.4-2.5-.5-5.5h4.7l.3 2.5 2.9.9 2.9-.9.4-3.8H15.8L14.5 14z" fill="#67e8f9" />
        </svg>
      );
      break;
    case 'css':
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path d="M8 6l3 33 13 4 13-4 3-33H8z" fill="#082542" stroke="#06b6d4" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M24 9v31l10.2-3.1 2.4-27.9H24z" fill="#06b6d4" fillOpacity="0.16" />
          <path d="M14.5 14h19l-1.3 14.5-8.2 8.5-7.4-2.5-.5-5.5h4.7l.3 2.5 2.9.9 2.9-.9.4-4H16.8l-.4-4.7h11.3l.4-3.8H14.9L14.5 14z" fill="#22d3ee" />
        </svg>
      );
      break;
    case 'js':
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="6" fill="#082542" stroke="#67e8f9" strokeWidth="1.8" />
          <path d="M23.5 20.5v13.2c0 3.2-1.8 4.8-4.7 4.8-2.2 0-3.7-1.1-4.5-2.6l3-1.8c.4.8.9 1.4 1.8 1.4 1 0 1.5-.5 1.5-2.1V20.5h2.9z" fill="#67e8f9" />
          <path d="M35.7 23.6c-.5-1.1-1.5-1.8-2.8-1.8-1.3 0-2.1.6-2.1 1.5 0 1 .8 1.4 2.5 2.1l1 .4c2.8 1.1 4.1 2.5 4.1 5.2 0 3.1-2.3 5-5.8 5-3.2 0-5.2-1.5-6.1-3.6l3-1.7c.5 1.3 1.4 2.1 3 2.1 1.4 0 2.3-.6 2.3-1.6 0-1-.6-1.5-2.2-2.2l-1-.4c-2.6-1-4.3-2.3-4.3-5.2 0-2.9 2.2-4.8 5.4-4.8 2.4 0 4.2.9 5.3 2.9l-2.3 1.9z" fill="#22d3ee" />
        </svg>
      );
      break;
    case 'ts':
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="6" fill="#082542" stroke="#0ea5e9" strokeWidth="1.8" />
          <path d="M11.5 20.5h13.8v3.1h-5v14.1h-3.8V23.6h-5v-3.1z" fill="#38bdf8" />
          <path d="M36.3 23.7c-.6-.9-1.6-1.4-2.8-1.4-1.3 0-2.2.5-2.2 1.4 0 1 .8 1.3 2.5 2l1 .4c2.8 1.1 4.1 2.5 4.1 5.2 0 3.1-2.3 5-5.8 5-3.2 0-5.2-1.4-6.1-3.4l2.9-1.8c.5 1.2 1.4 2 3 2 1.4 0 2.3-.6 2.3-1.6 0-1-.6-1.5-2.2-2.1l-1-.4c-2.6-1-4.3-2.3-4.3-5.1 0-2.9 2.2-4.8 5.4-4.8 2.4 0 4.2.9 5.3 2.8l-2.1 1.8z" fill="#e6f6fc" />
        </svg>
      );
      break;
    case 'python':
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path
            d="M23.7 7c-7.5 0-7.1 3.2-7.1 3.2v4.6h7.4v1.5H13.5S8 15.6 8 23.1s4.8 7.3 4.8 7.3h2.9v-3.9s-.2-4.8 4.7-4.8h7.4s4.2.1 4.2-4.1V11s.7-4-8.3-4zm-4.1 3.1a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z"
            fill="#0c3f63"
            stroke="#22d3ee"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M24.3 41c7.5 0 7.1-3.2 7.1-3.2v-4.6H24v-1.5h10.5s5.5.7 5.5-6.8-4.8-7.3-4.8-7.3h-2.9v3.9s.2 4.8-4.7 4.8h-7.4s-4.2-.1-4.2 4.1V37s-.7 4 8.3 4zm4.1-3.1a1.4 1.4 0 1 1 0-2.8 1.4 1.4 0 0 1 0 2.8z"
            fill="#22d3ee"
            fillOpacity="0.24"
            stroke="#67e8f9"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );
      break;
    case 'markdown':
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="11" width="40" height="26" rx="5" fill="#082542" stroke="#22d3ee" strokeWidth="1.8" />
          <path d="M10.5 30V18h3.4l3.6 5.2 3.6-5.2h3.4v12h-3.4v-6.6l-3.6 5-3.6-5V30h-3.4z" fill="#e6f6fc" />
          <path d="M33 18v7.6h-3.3L34.7 31l5-5.4h-3.3V18H33z" fill="#22d3ee" />
        </svg>
      );
      break;
    case 'node':
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path
            d="M24 5l16.5 9.5v19L24 43 7.5 33.5v-19L24 5z"
            fill="#082542"
            stroke="#38bdf8"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M24 12.5l10 5.8v11.4l-10 5.8-10-5.8V18.3l10-5.8z" fill="#38bdf8" fillOpacity="0.18" stroke="#22d3ee" strokeWidth="1.4" />
          <path d="M20.5 29V19l7 10V19" stroke="#e6f6fc" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
      break;
    case 'postgres':
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path
            d="M11 19c0-6.5 5.4-11 13-11 7.6 0 13 4.5 13 11 0 5.2-2.6 8.8-5 10.6v7.9c0 1.9-1.5 3.5-3.4 3.5-1.9 0-3.4-1.5-3.4-3.4v-5.6h-2.4v5.6c0 1.9-1.5 3.4-3.4 3.4-1.9 0-3.4-1.6-3.4-3.5v-7.9C13.6 27.8 11 24.2 11 19z"
            fill="#082542"
            stroke="#38bdf8"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="19" cy="18.5" r="1.8" fill="#67e8f9" />
          <circle cx="29" cy="18.5" r="1.8" fill="#67e8f9" />
          <path d="M21 24.5h6M24 24.5v8.5" stroke="#22d3ee" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M11 18c-3.2.5-5 3.4-4.2 6.8.6 2.5 2.4 3.9 4.5 3.9" stroke="#38bdf8" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M37 18c3.2.5 5 3.4 4.2 6.8-.6 2.5-2.4 3.9-4.5 3.9" stroke="#38bdf8" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );
      break;
    case 'mongodb':
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path
            d="M24 5.5s11 10.6 11 22c0 7.7-5.5 11.7-11 14-5.5-2.3-11-6.3-11-14 0-11.4 11-22 11-22z"
            fill="#082542"
            stroke="#0ea5e9"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M24 5.5v36c5.5-2.3 11-6.3 11-14 0-11.4-11-22-11-22z" fill="#38bdf8" fillOpacity="0.2" />
          <path d="M24 14v30" stroke="#67e8f9" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
      break;
    case 'tailwind':
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <path
            d="M24 13c-5.3 0-8.7 2.7-10 8 2-2.7 4.3-3.7 7-3 1.5.4 2.6 1.5 3.8 2.7 2 2 4.3 4.3 9.2 4.3 5.3 0 8.7-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-.4-2.6-1.5-3.8-2.7C31.2 15.3 28.9 13 24 13z"
            fill="#22d3ee"
            fillOpacity="0.88"
          />
          <path
            d="M14 25c-5.3 0-8.7 2.7-10 8 2-2.7 4.3-3.7 7-3 1.5.4 2.6 1.5 3.8 2.7 2 2 4.3 4.3 9.2 4.3 5.3 0 8.7-2.7 10-8-2 2.7-4.3 3.7-7 3-1.5-.4-2.6-1.5-3.8-2.7C21.2 27.3 18.9 25 14 25z"
            fill="#06b6d4"
            fillOpacity="0.72"
          />
        </svg>
      );
      break;
    case 'react':
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="3.4" fill="#67e8f9" />
          <ellipse cx="24" cy="24" rx="18" ry="6.8" stroke="#22d3ee" strokeWidth="1.8" />
          <ellipse cx="24" cy="24" rx="18" ry="6.8" transform="rotate(60 24 24)" stroke="#22d3ee" strokeWidth="1.8" />
          <ellipse cx="24" cy="24" rx="18" ry="6.8" transform="rotate(120 24 24)" stroke="#06b6d4" strokeWidth="1.8" />
        </svg>
      );
      break;
    case 'pytorch':
    default:
      svg = (
        <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
          {/* Neural / LLM node constellation */}
          <path
            d="M12 16l12-6 12 6M12 16v16l12 6 12-6V16M12 16l12 8 12-8M24 24v14"
            stroke="#22d3ee"
            strokeOpacity="0.65"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="24" cy="10" r="3.2" fill="#082542" stroke="#67e8f9" strokeWidth="1.8" />
          <circle cx="12" cy="16" r="3" fill="#082542" stroke="#22d3ee" strokeWidth="1.8" />
          <circle cx="36" cy="16" r="3" fill="#082542" stroke="#22d3ee" strokeWidth="1.8" />
          <circle cx="12" cy="32" r="3" fill="#082542" stroke="#22d3ee" strokeWidth="1.8" />
          <circle cx="36" cy="32" r="3" fill="#082542" stroke="#22d3ee" strokeWidth="1.8" />
          <circle cx="24" cy="38" r="3.2" fill="#082542" stroke="#67e8f9" strokeWidth="1.8" />
          <circle cx="24" cy="24" r="4" fill="#22d3ee" fillOpacity="0.85" />
        </svg>
      );
      break;
  }

  return (
    <span className={wrapClass} style={wrapStyle}>
      {svg}
    </span>
  );
}

