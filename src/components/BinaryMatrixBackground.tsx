import { useEffect, useRef } from 'react';

interface StreamColumn {
  x: number;
  y: number;
  speed: number;
  pattern: string[];
  opacity: number;
  layer: number; // 0 = far, 1 = mid, 2 = near
  stepOffset: number;
}

const BINARY_GROUPS = ['00100', '10010', '01001', '00110', '10100', '00010', '01100', '11000'];

interface BinaryMatrixBackgroundProps {
  paused?: boolean;
}

export function BinaryMatrixBackground({ paused = false }: BinaryMatrixBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let columns: StreamColumn[] = [];
    const colWidth = 46;
    const rowHeight = 20;

    const buildColumns = () => {
      const count = Math.ceil(width / colWidth) + 1;
      columns = Array.from({ length: count }, (_, idx) => {
        const layer = idx % 3;
        const speedBase = layer === 0 ? 18 : layer === 1 ? 30 : 44;
        const patternSeed = idx % BINARY_GROUPS.length;
        const group = BINARY_GROUPS[patternSeed];
        const rows = Math.ceil(height / rowHeight) + 16;
        const pattern = Array.from({ length: rows }, (_r, rIdx) => {
          // Emphasize 00100 rhythm throughout the architecture
          if ((rIdx + idx) % 7 === 0) return '00100';
          return BINARY_GROUPS[(patternSeed + Math.floor(rIdx / 5)) % BINARY_GROUPS.length][
            rIdx % group.length
          ] === '1'
            ? '1'
            : '0';
        });

        return {
          x: idx * colWidth + 14,
          y: -((idx * 137) % (height + 400)),
          speed: speedBase + ((idx * 13) % 14),
          pattern,
          opacity: layer === 0 ? 0.09 : layer === 1 ? 0.14 : 0.21,
          layer,
          stepOffset: idx * 3,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildColumns();
    };

    const drawGridAndStreams = (timeSec: number, isStatic: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural vertical hairline grid
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.045)';
      ctx.lineWidth = 1;
      for (let x = colWidth; x < width; x += colWidth * 2) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
        ctx.stroke();
      }

      // Subtle horizontal architectural ticks
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.032)';
      for (let y = 120; y < height; y += 120) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
        ctx.stroke();
      }

      ctx.textBaseline = 'top';
      ctx.textAlign = 'center';

      const pointer = pointerRef.current;

      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];
        const fontSize = col.layer === 0 ? 11 : col.layer === 1 ? 12 : 13;
        ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;

        const travel = isStatic ? 0 : timeSec * col.speed;
        const cycleHeight = height + 360;
        const streamHead = ((col.y + travel) % cycleHeight + cycleHeight) % cycleHeight - 160;
        const tailLength = col.layer === 2 ? 18 : col.layer === 1 ? 14 : 10;

        for (let t = 0; t < tailLength; t++) {
          const drawY = streamHead - t * rowHeight;
          if (drawY < -rowHeight || drawY > height + rowHeight) continue;

          const charIndex = Math.abs(Math.floor((drawY + col.stepOffset * 17) / rowHeight)) % col.pattern.length;
          const token = col.pattern[charIndex];
          const isGroup = token.length > 1;
          const fade = 1 - t / tailLength;

          let boost = 0;
          if (pointer.active) {
            const dx = col.x - pointer.x;
            const dy = drawY - pointer.y;
            const distSq = dx * dx + dy * dy;
            if (distSq < 180 * 180) {
              boost = (1 - Math.sqrt(distSq) / 180) * 0.34;
            }
          }

          if (t === 0 && !isStatic) {
            ctx.fillStyle = `rgba(165, 243, 252, ${Math.min(0.75, col.opacity * 2.4 + boost)})`;
          } else {
            const alpha = Math.min(0.65, col.opacity * fade * 1.15 + boost);
            ctx.fillStyle = isGroup
              ? `rgba(34, 211, 238, ${alpha})`
              : `rgba(14, 165, 233, ${alpha * 0.9})`;
          }

          ctx.fillText(isGroup ? '00100' : token, col.x, drawY);
        }
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      pointerRef.current.x = event.clientX;
      pointerRef.current.y = event.clientY;
      pointerRef.current.active = true;
    };

    const handleMouseLeave = () => {
      pointerRef.current.active = false;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    let elapsedSec = 0;
    let lastNow = performance.now();
    let drewPausedFrame = false;

    if (prefersReducedMotion) {
      drawGridAndStreams(0, true);
    } else {
      const render = (now: number) => {
        const dt = Math.min(0.1, (now - lastNow) / 1000);
        lastNow = now;
        if (!pausedRef.current) {
          drewPausedFrame = false;
          elapsedSec += dt;
          drawGridAndStreams(elapsedSec, false);
        } else if (!drewPausedFrame) {
          drawGridAndStreams(elapsedSec, true);
          drewPausedFrame = true;
        }
        rafId = requestAnimationFrame(render);
      };
      rafId = requestAnimationFrame(render);
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Base obsidian cyan-tinted atmospheric glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 18% 12%, rgba(0, 198, 255, 0.18) 0%, transparent 45%), radial-gradient(circle at 82% 72%, rgba(14, 165, 233, 0.16) 0%, transparent 48%), linear-gradient(180deg, #030914 0%, #040d1b 55%, #020710 100%)',
        }}
      />
      {/* Floating modern GPU aurora light orbs */}
      <div
        className="aurora-orb-a absolute -top-32 -left-24 h-[420px] w-[420px] rounded-full opacity-35"
        style={{
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.28) 0%, transparent 70%)',
        }}
      />
      <div
        className="aurora-orb-b absolute -right-28 bottom-10 h-[460px] w-[460px] rounded-full opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(14, 165, 233, 0.3) 0%, transparent 70%)',
        }}
      />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      {/* Vignette for razor-sharp foreground text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 22%, rgba(3, 9, 20, 0.68) 100%)',
        }}
      />
    </div>
  );
}
