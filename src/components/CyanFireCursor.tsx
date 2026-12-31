import { useEffect } from 'react';

interface CyanFireCursorProps {
  enabled?: boolean;
}

/**
 * Zero-Lag Throwing Fireball Animated Cursor:
 * - Keeps the native OS hardware SVG fireball cursor ON (0ms real mouse speed!)
 * - Computes pointer velocity/angle to launch directional flame jets behind movement
 *   so it feels like throwing a blazing cyan fireball across the screen
 * - Fires a glowing core flash + dual shockwave rings + directional spark burst on click
 * - Updates --mx / --my spotlight coordinates on hovered .spotlight-card elements
 * Zero rAF loop, zero mix-blend-mode, zero input lag.
 */
export function CyanFireCursor({ enabled = true }: CyanFireCursorProps) {
  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.add('cyan-fire-cursor-off');
      return () => {
        root.classList.remove('cyan-fire-cursor-off');
      };
    }

    root.classList.remove('cyan-fire-cursor-off');

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer) return;

    // Live radial spotlight coordinate tracking for modern cards
    const onSpotlightMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const target = event.target instanceof Element ? event.target.closest('.spotlight-card') : null;
      if (target instanceof HTMLElement) {
        const rect = target.getBoundingClientRect();
        target.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        target.style.setProperty('--my', `${event.clientY - rect.top}px`);
      }
    };

    window.addEventListener('pointermove', onSpotlightMove, { passive: true });

    if (reducedMotion) {
      return () => {
        window.removeEventListener('pointermove', onSpotlightMove);
      };
    }

    let lastEmitTime = 0;
    let lastX = 0;
    let lastY = 0;
    let hasLast = false;
    let lastAngleDeg = -35;

    const spawnFireTrail = (
      x: number,
      y: number,
      dx: number,
      dy: number,
      speed: number,
      isPointer: boolean
    ) => {
      const dist = Math.hypot(dx, dy);
      const angleRad = dist > 1 ? Math.atan2(dy, dx) : (lastAngleDeg * Math.PI) / 180;
      const angleDeg = (angleRad * 180) / Math.PI;
      lastAngleDeg = angleDeg;

      // Directional blazing comet streak (trails opposite to throw direction)
      if (speed > 0.35) {
        const streak = document.createElement('span');
        const streakLen = Math.min(isPointer ? 48 : 38, Math.max(14, speed * (isPointer ? 24 : 18)));
        const tailBack = Math.min(26, speed * 11);
        streak.className = isPointer ? 'fireball-jet-streak fireball-jet-hot' : 'fireball-jet-streak';
        streak.style.left = `${x}px`;
        streak.style.top = `${y}px`;
        streak.style.width = `${streakLen.toFixed(1)}px`;
        streak.style.height = isPointer ? '11px' : '8px';
        streak.style.setProperty('--rot', `${angleDeg.toFixed(1)}deg`);
        streak.style.setProperty('--tail-x', `${(-Math.cos(angleRad) * tailBack).toFixed(1)}px`);
        streak.style.setProperty('--tail-y', `${(-Math.sin(angleRad) * tailBack).toFixed(1)}px`);
        document.body.appendChild(streak);
        window.setTimeout(() => streak.remove(), 260);
      }

      // Scattered rising cyan embers flung off the fireball
      const emberCount = speed > 1.25 || isPointer ? 2 : 1;
      for (let i = 0; i < emberCount; i++) {
        const ember = document.createElement('span');
        const spread = (Math.random() - 0.5) * 1.1;
        const kick = 12 + Math.random() * (isPointer ? 28 : 20);
        const oppAngle = angleRad + Math.PI + spread;
        const driftX = Math.cos(oppAngle) * kick;
        const driftY = Math.sin(oppAngle) * kick - 8;
        const size = isPointer ? 6.5 + Math.random() * 5.5 : 4.5 + Math.random() * 5;

        ember.className = isPointer || i === 0 ? 'fire-ember-particle fire-ember-hot' : 'fire-ember-particle';
        ember.style.left = `${x}px`;
        ember.style.top = `${y}px`;
        ember.style.width = `${size.toFixed(1)}px`;
        ember.style.height = `${size.toFixed(1)}px`;
        ember.style.setProperty('--dx', `${driftX.toFixed(1)}px`);
        ember.style.setProperty('--dy', `${driftY.toFixed(1)}px`);
        document.body.appendChild(ember);
        window.setTimeout(() => ember.remove(), 400);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const now = performance.now();
      if (!hasLast) {
        hasLast = true;
        lastX = event.clientX;
        lastY = event.clientY;
        lastEmitTime = now;
        return;
      }

      const dt = Math.max(8, now - lastEmitTime);
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      const distSq = dx * dx + dy * dy;

      if (dt < 22 && distSq < 40) return;

      const speed = Math.sqrt(distSq) / dt;
      lastEmitTime = now;
      lastX = event.clientX;
      lastY = event.clientY;

      const isPointer =
        event.target instanceof Element &&
        Boolean(event.target.closest('a, button, select, [role="button"], [role="tab"]'));

      spawnFireTrail(event.clientX, event.clientY, dx, dy, speed, isPointer);
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      const x = event.clientX;
      const y = event.clientY;

      // Blazing impact flash core
      const core = document.createElement('span');
      core.className = 'fireball-impact-core';
      core.style.left = `${x}px`;
      core.style.top = `${y}px`;
      document.body.appendChild(core);
      window.setTimeout(() => core.remove(), 280);

      // Dual expanding shockwave rings
      const ring = document.createElement('span');
      ring.className = 'fireball-click-ring';
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      document.body.appendChild(ring);
      window.setTimeout(() => ring.remove(), 360);

      // Launched fireball comet burst along current throw angle
      const launchRad = (lastAngleDeg * Math.PI) / 180;
      const projectile = document.createElement('span');
      projectile.className = 'fireball-thrown-orb';
      projectile.style.left = `${x}px`;
      projectile.style.top = `${y}px`;
      projectile.style.setProperty('--rot', `${lastAngleDeg.toFixed(1)}deg`);
      projectile.style.setProperty('--throw-x', `${(Math.cos(launchRad) * 68).toFixed(1)}px`);
      projectile.style.setProperty('--throw-y', `${(Math.sin(launchRad) * 68).toFixed(1)}px`);
      document.body.appendChild(projectile);
      window.setTimeout(() => projectile.remove(), 340);

      // 8 fast radial blazing fire sparks
      for (let i = 0; i < 8; i++) {
        const spark = document.createElement('span');
        const angle = (i / 8) * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
        const dist = 26 + Math.random() * 24;
        spark.className = 'fire-ember-particle fire-ember-hot';
        spark.style.left = `${x}px`;
        spark.style.top = `${y}px`;
        spark.style.width = `${(5.5 + Math.random() * 3.5).toFixed(1)}px`;
        spark.style.height = `${(5.5 + Math.random() * 3.5).toFixed(1)}px`;
        spark.style.setProperty('--dx', `${(Math.cos(angle) * dist).toFixed(1)}px`);
        spark.style.setProperty('--dy', `${(Math.sin(angle) * dist).toFixed(1)}px`);
        document.body.appendChild(spark);
        window.setTimeout(() => spark.remove(), 400);
      }
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onSpotlightMove);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [enabled]);

  return null;
}

