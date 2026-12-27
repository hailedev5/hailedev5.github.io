import { useEffect, useState } from 'react';
import { BrandLogo } from './BrandLogo';

interface LoadingScreenProps {
  onComplete: () => void;
}

const BINARY_FRAMES = ['00100 10010', '01001 00100', '10100 01100', '00110 00100'];

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [frameIndex, setFrameIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      onComplete();
      return;
    }

    const duration = 1150;
    const start = performance.now();
    let rafId = 0;
    let exitTimer = 0;

    const frameTimer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % BINARY_FRAMES.length);
    }, 150);

    const step = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      // Fast ease-out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setExiting(true);
        exitTimer = window.setTimeout(onComplete, 340);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(frameTimer);
      clearTimeout(exitTimer);
    };
  }, [onComplete]);

  const handleSkip = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(onComplete, 220);
  };

  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      onClick={handleSkip}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#030914] px-6 transition-all duration-300 ${
        exiting ? 'pointer-events-none opacity-0 scale-[1.02]' : 'opacity-100 scale-100'
      }`}
    >
      <div className="flex w-full max-w-sm flex-col items-center text-center">
        <div className="relative mb-6">
          <div className="absolute -inset-4 rounded-2xl bg-cyan-400/10 blur-xl" />
          <BrandLogo className="relative h-16 w-16" animated />
        </div>

        <p className="font-display text-xl font-semibold tracking-tight text-[#e6f6fc]">
          Hailemariam Tesfaye
        </p>
        <p className="mt-1 font-mono text-xs tracking-[0.22em] text-cyan-300/80">
          {BINARY_FRAMES[frameIndex]}
        </p>

        {/* Progress track */}
        <div className="mt-7 h-[3px] w-full overflow-hidden rounded-full bg-[#0c2848]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-600 via-cyan-400 to-sky-200 transition-transform duration-75"
            style={{
              transform: `scaleX(${progress / 100})`,
              transformOrigin: 'left center',
            }}
          />
        </div>

        <div className="mt-3 flex w-full items-center justify-between text-xs text-[#8db2c4]">
          <span>Loading portfolio</span>
          <span className="font-mono tabular-nums text-cyan-300">{progress}%</span>
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-8 text-xs text-[#7399ac] underline-offset-4 transition-colors hover:text-cyan-300 hover:underline"
        >
          Click anywhere to skip
        </button>
      </div>
    </div>
  );
}
