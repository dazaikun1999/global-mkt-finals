import { useEffect, useRef } from 'react';

interface DotRingCursorProps {
  enabled: boolean;
  isDark: boolean;
}

const CLICKABLE_SELECTOR =
  'a, button, [role="button"], input[type="range"], input[type="checkbox"], input[type="radio"], select, label, summary, [data-cursor="pointer"]';

const TEXT_INPUT_SELECTOR =
  'input[type="text"], input[type="search"], input[type="email"], input[type="password"], textarea, [contenteditable="true"]';

export function DotRingCursor({ enabled, isDark }: DotRingCursorProps) {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      document.documentElement.classList.remove('dot-ring-active');
      return;
    }

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) {
      document.documentElement.classList.remove('dot-ring-active');
      return;
    }

    document.documentElement.classList.add('dot-ring-active');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let ringScale = 1;
    let targetScale = 1;
    let visible = false;
    let overTextInput = false;
    let isPressed = false;
    let isHovering = false;
    let rafId = 0;
    let lastTime = performance.now();

    const updateVisibility = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) return;
      const show = visible && !overTextInput;
      dot.style.opacity = show ? '1' : '0';
      ring.style.opacity = show ? (isHovering ? '0.9' : '0.68') : '0';
    };

    const handleMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
      }

      const target = e.target as HTMLElement | null;
      overTextInput = Boolean(target?.closest(TEXT_INPUT_SELECTOR));
      isHovering = !overTextInput && Boolean(target?.closest(CLICKABLE_SELECTOR));

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${
          isPressed ? 0.8 : 1
        })`;
      }

      targetScale = isPressed ? 0.78 : isHovering ? 1.65 : 1;
      updateVisibility();
    };

    const handleDown = () => {
      isPressed = true;
      targetScale = 0.75;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(0.75)`;
      }
    };

    const handleUp = () => {
      isPressed = false;
      targetScale = isHovering ? 1.65 : 1;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(1)`;
      }
    };

    const handleLeave = () => {
      visible = false;
      updateVisibility();
    };

    const animate = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Frame-rate independent exponential spring trailing
      const followRate = 1 - Math.exp(-13.5 * dt);
      const scaleRate = 1 - Math.exp(-16 * dt);
      ringX += (mouseX - ringX) * followRate;
      ringY += (mouseY - ringY) * followRate;
      ringScale += (targetScale - ringScale) * scaleRate;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale.toFixed(3)})`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    document.addEventListener('pointerleave', handleLeave);
    window.addEventListener('blur', handleLeave);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      document.documentElement.classList.remove('dot-ring-active');
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      document.removeEventListener('pointerleave', handleLeave);
      window.removeEventListener('blur', handleLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9990] hidden lg:block no-print" aria-hidden="true">
      {/* 28px trailing hollow ring */}
      <div
        ref={ringRef}
        className="fixed left-0 top-0 h-7 w-7 rounded-full border-[1.5px] opacity-0 will-change-transform transition-opacity duration-150"
        style={{
          borderColor: isDark ? '#F3EFE9' : '#141413',
        }}
      />
      {/* 7px crisp instant inner dot */}
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-[7px] w-[7px] rounded-full opacity-0 will-change-transform transition-opacity duration-150"
        style={{
          backgroundColor: '#EC5228',
        }}
      />
    </div>
  );
}
