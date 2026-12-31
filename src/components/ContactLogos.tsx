export type ContactIconType = 'email' | 'phone' | 'github' | 'linkedin' | 'telegram' | 'channel';

const CONTACT_MOTION_MAP: Record<ContactIconType, { cls: string; delay: string }> = {
  phone: { cls: 'logo-anim-ring', delay: '0.2s' },
  email: { cls: 'logo-anim-float', delay: '0s' },
  github: { cls: 'logo-anim-pulse', delay: '0.35s' },
  linkedin: { cls: 'logo-anim-tilt', delay: '0.5s' },
  telegram: { cls: 'logo-anim-glide', delay: '0.15s' },
  channel: { cls: 'logo-anim-broadcast', delay: '0.4s' },
};

export function ContactLogo({ type, className = 'h-6 w-6' }: { type: ContactIconType; className?: string }) {
  const motion = CONTACT_MOTION_MAP[type];
  let svg;

  switch (type) {
    case 'phone':
      svg = (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#061c36" stroke="#22d3ee" strokeWidth="1.6" />
          <path
            d="M8.6 6.8h1.9l1.2 3.1-1.4 1.1a9.8 9.8 0 0 0 2.7 2.7l1.1-1.4 3.1 1.2v1.9c0 1.1-.9 2-2 1.9C10.5 17 7 13.5 6.7 8.8c-.1-1.1.8-2 1.9-2z"
            fill="#67e8f9"
            fillOpacity="0.9"
          />
        </svg>
      );
      break;
    case 'email':
      svg = (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="4.5" width="19" height="15" rx="3" stroke="#22d3ee" strokeWidth="1.7" fill="#061c36" />
          <path d="M3.5 6.5l8.5 6.2 8.5-6.2" stroke="#67e8f9" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
      break;
    case 'github':
      svg = (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <path
            d="M12 2.2C6.59 2.2 2.2 6.59 2.2 12c0 4.33 2.81 8 6.7 9.3.49.09.67-.21.67-.47v-1.84c-2.73.59-3.3-1.16-3.3-1.16-.45-1.13-1.09-1.43-1.09-1.43-.89-.61.07-.6.07-.6.98.07 1.5 1.01 1.5 1.01.87 1.5 2.29 1.07 2.85.82.09-.63.34-1.07.62-1.31-2.18-.25-4.47-1.09-4.47-4.85 0-1.07.38-1.95 1.01-2.63-.1-.25-.44-1.25.1-2.6 0 0 .82-.26 2.7 1.01a9.35 9.35 0 0 1 4.91 0c1.87-1.27 2.69-1.01 2.69-1.01.54 1.35.2 2.35.1 2.6.63.68 1.01 1.56 1.01 2.63 0 3.77-2.29 4.6-4.48 4.84.35.3.66.9.66 1.82v2.7c0 .26.18.57.68.47A9.8 9.8 0 0 0 21.8 12c0-5.41-4.39-9.8-9.8-9.8z"
            fill="#67e8f9"
          />
        </svg>
      );
      break;
    case 'linkedin':
      svg = (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#061c36" stroke="#38bdf8" strokeWidth="1.7" />
          <path d="M7.6 10.2v6.4M7.6 7.4v.01" stroke="#67e8f9" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M11.6 16.6v-3.7c0-1.6 1-2.7 2.5-2.7 1.4 0 2.3 1 2.3 2.7v3.7M11.6 10.2v6.4" stroke="#67e8f9" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
      break;
    case 'telegram':
      svg = (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#061c36" stroke="#22d3ee" strokeWidth="1.7" />
          <path
            d="M16.9 8.1L6.6 12.1c-.7.3-.7.7-.1.9l2.6.8 6.1-3.8c.3-.2.6-.1.3.1l-4.9 4.5-.2 2.7c.3 0 .4-.1.6-.3l1.3-1.3 2.7 2c.5.3.9.1 1-.5l1.8-8.5c.2-.7-.3-1-.9-.6z"
            fill="#67e8f9"
          />
        </svg>
      );
      break;
    case 'channel':
    default:
      svg = (
        <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#061c36" stroke="#38bdf8" strokeWidth="1.7" />
          <path
            d="M7.5 13.6h2.2l4.7 3V7.4l-4.7 3H7.5c-.6 0-1 .4-1 1v1.2c0 .6.4 1 1 1z"
            fill="#67e8f9"
            fillOpacity="0.88"
          />
          <path d="M16.6 9.8c.9.9.9 3.5 0 4.4M18.3 8.2c1.8 1.9 1.8 5.7 0 7.6" stroke="#38bdf8" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
      break;
  }

  return (
    <span
      className={`inline-flex items-center justify-center ${motion.cls}`}
      style={{ animationDelay: motion.delay }}
    >
      {svg}
    </span>
  );
}

