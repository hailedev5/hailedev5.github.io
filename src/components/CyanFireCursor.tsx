import { useEffect, useRef } from 'react';

type CursorMode = 'default' | 'pointer' | 'text';

interface CyanFireCursorProps {
  enabled?: boolean;
}

const TRAIL_COUNT = 10;

function detectCursorMode(target: EventTarget | null): CursorMode {
  if (!(target instanceof Element)) return 'default';
  if (
    target.closest(
      'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]'
    )
  ) {
    return 'text';
  }
  if (
    target.closest(
      'a, button, select, [role="button"], [role="tab"], [role="link"], label[for], input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"]'
    )
  ) {
    return 'pointer';
  }
  return 'default';
}

export function CyanFireCursor({ enabled = true }: CyanFireCursorProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const headRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!enabled || !finePointer || reducedMotion) {
      document.documentElement.classList.remove('cyan-fire-cursor-active');
      return;
    }

    const root = rootRef.current;
    const head = headRef.current;
    if (!root || !head) return;

    document.documentElement.classList.add('cyan-fire-cursor-active');

    let targetX = -100;
    let targetY = -100;
    let visible = false;
    let mode: CursorMode = 'default';
    let pressed = false;
    let rafId = 0;

    // Trail positions follow tightly for a fast molten fireball comet tail
    const trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 }));

    const applyHeadState = () => {
      head.dataset.mode = mode;
      head.dataset.pressed = pressed ? 'true' : 'false';
    };

    const spawnBurst = (x: number, y: number) => {
      const count = 8;
      for (let i = 0; i < count; i++) {
        const spark = document.createElement('span');
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
        const dist = 20 + Math.random() * 22;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist - 8;

        spark.className = 'fireball-burst-spark';
        spark.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1)`;
        root.appendChild(spark);

        requestAnimationFrame(() => {
          spark.style.transform = `translate3d(${x + tx}px, ${y + ty}px, 0) scale(0.15)`;
          spark.style.opacity = '0';
        });

        window.setTimeout(() => {
          spark.remove();
        }, 280);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;

      // Update main fireball head IMMEDIATELY on event for zero-lag hardware-fast feel
      head.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

      if (!visible) {
        visible = true;
        root.style.opacity = '1';
        for (let i = 0; i < TRAIL_COUNT; i++) {
          trail[i].x = targetX;
          trail[i].y = targetY;
        }
      }

      const nextMode = detectCursorMode(event.target);
      if (nextMode !== mode) {
        mode = nextMode;
        applyHeadState();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      targetX = event.clientX;
      targetY = event.clientY;
      head.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      pressed = true;
      mode = detectCursorMode(event.target);
      applyHeadState();
      spawnBurst(targetX, targetY);
    };

    const onPointerUp = () => {
      pressed = false;
      applyHeadState();
    };

    const onMouseLeave = () => {
      visible = false;
      root.style.opacity = '0';
    };

    const onMouseEnter = () => {
      visible = true;
      root.style.opacity = '1';
    };

    // High-speed GPU transform loop strictly for the lightweight 10-dot flame tail
    const tick = () => {
      if (visible) {
        let prevX = targetX;
        let prevY = targetY;
        const followRate = 0.56; // Very snappy fast tail — never sluggish

        for (let i = 0; i < TRAIL_COUNT; i++) {
          const node = trail[i];
          node.x += (prevX - node.x) * followRate;
          node.y += (prevY - node.y) * followRate - 0.55; // Subtle rising heat lift
          prevX = node.x;
          prevY = node.y;

          const el = trailRefs.current[i];
          if (el) {
            const scale = (1 - i / TRAIL_COUNT) * (mode === 'pointer' ? 1.25 : 1);
            el.style.transform = `translate3d(${node.x}px, ${node.y}px, 0) scale(${scale.toFixed(3)})`;
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    applyHeadState();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      document.documentElement.classList.remove('cyan-fire-cursor-active');
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fireball-cursor-root pointer-events-none fixed inset-0 z-[9999] overflow-hidden opacity-0"
    >
      {/* Ultra-fast GPU-accelerated fireball trail */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el;
          }}
          className="fireball-trail-dot"
          style={{
            opacity: Number(((1 - i / TRAIL_COUNT) * 0.78).toFixed(2)),
          }}
        />
      ))}

      {/* Zero-lag molten cyan fireball head */}
      <div ref={headRef} className="fireball-head" data-mode="default" data-pressed="false">
        <div className="fireball-corona" />
        <div className="fireball-orbit">
          <span className="fireball-ember fireball-ember-1" />
          <span className="fireball-ember fireball-ember-2" />
        </div>
        <div className="fireball-flame-ring" />
        <div className="fireball-core" />
        <div className="fireball-caret" />
      </div>
    </div>
  );
}
