import { useState } from 'react';

interface BrandLogoProps {
  className?: string;
  animated?: boolean;
  showOrbit?: boolean;
}

const LOGO_IMAGE_PATH = `${import.meta.env.BASE_URL}assets/aistudio/Gemini_cbc5b728.png`;

export function BrandLogo({
  className = 'w-9 h-9',
  animated = true,
  showOrbit = true,
}: BrandLogoProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <span
      className={`group relative inline-flex shrink-0 items-center justify-center rounded-full ${className}`}
      aria-hidden="true"
    >
      {/* Outer soft pulsing cyan ring glow */}
      {showOrbit && (
        <span
          className={`pointer-events-none absolute -inset-[3px] rounded-full bg-gradient-to-tr from-cyan-500/35 via-sky-300/15 to-blue-400/40 blur-[4px] ${
            animated ? 'animate-ring-glow' : 'opacity-50'
          }`}
        />
      )}

      {/* Animated segmented HUD orbital ring */}
      {showOrbit && (
        <svg
          viewBox="0 0 100 100"
          className={`pointer-events-none absolute -inset-[4px] h-[calc(100%+8px)] w-[calc(100%+8px)] ${
            animated ? 'animate-orbit-slow' : ''
          }`}
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="46"
            stroke="#22d3ee"
            strokeOpacity="0.6"
            strokeWidth="2.4"
            strokeDasharray="34 18 12 18"
            strokeLinecap="round"
          />
          <circle cx="50" cy="4" r="3" fill="#67e8f9" />
          <circle cx="96" cy="50" r="2.2" fill="#38bdf8" />
        </svg>
      )}

      {/* Secondary counter-rotating micro orbital ring */}
      {showOrbit && animated && (
        <svg
          viewBox="0 0 100 100"
          className="animate-orbit-reverse pointer-events-none absolute -inset-[2px] h-[calc(100%+4px)] w-[calc(100%+4px)] opacity-75"
          fill="none"
        >
          <circle
            cx="50"
            cy="50"
            r="47"
            stroke="#67e8f9"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            strokeDasharray="10 26"
            strokeLinecap="round"
          />
          <circle cx="4" cy="50" r="1.8" fill="#a5f3fc" />
        </svg>
      )}

      {/* Inner clipped logo container */}
      <span
        className={`relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-cyan-400/60 bg-[#040d1d] shadow-[inset_0_0_12px_rgba(34,211,238,0.2)] transition-transform duration-300 group-hover:scale-105 ${
          animated ? 'logo-anim-emblem' : ''
        }`}
      >
        {!imgFailed ? (
          <img
            src={LOGO_IMAGE_PATH}
            alt="Hailemariam Tesfaye developer logo"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full scale-[1.06] object-cover transition-transform duration-300 group-hover:scale-[1.12]"
          />
        ) : (
          <svg viewBox="0 0 64 64" className="h-full w-full p-2" fill="none">
            <path
              d="M17 20v24M31 20v24M17 32h14"
              stroke="#e6f6fc"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M36 22h14M43 22v22"
              stroke="#22d3ee"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </span>
    </span>
  );
}
