import { flushSync } from 'react-dom';

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

const WAVE_SAMPLES = 20;
const TRANSITION_DURATION_MS = 1100;
const TRANSITION_EASING = 'cubic-bezier(0.22, 0.61, 0.36, 1)';

function buildDiagonalWavePolygon(progress: number): string {
  // Starts at baseY = 6% so the wave enters immediately at 0ms with zero buffer lag.
  const baseY = 6 + progress * 124;
  const amp = 7.5 * (1 - Math.abs(progress * 2 - 1) * 0.45);
  const tilt = 16 * (1 - progress * 0.55);
  const points: string[] = [];

  for (let i = 0; i <= WAVE_SAMPLES; i++) {
    const t = i / WAVE_SAMPLES;
    const x = t * 100;
    const phase = t * Math.PI * 2.25 + progress * Math.PI * 2.1;
    const secondary = Math.sin(t * Math.PI * 4.5 - progress * Math.PI * 1.4) * 0.38;
    const waveOffset = (Math.sin(phase) + secondary) * amp;
    const diagOffset = (t - 0.5) * tilt;
    const y = Math.max(-8, Math.min(118, baseY + waveOffset - diagOffset));
    points.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
  }

  points.push('100% 0%', '0% 0%');
  return `polygon(${points.join(', ')})`;
}

/**
 * Triggers a zero-buffer diagonal wavy theme transition via the View Transition API.
 * Never adds a global transition-stall class so the reveal sweeps smoothly at 0ms.
 */
export function triggerWavyThemeTransition(
  nextIsDark: boolean,
  applyTheme: (dark: boolean) => void
): void {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const commitDomTheme = () => {
    document.documentElement.classList.toggle('dark', nextIsDark);
    applyTheme(nextIsDark);
  };

  const doc = document as DocumentWithTransition;
  if (prefersReducedMotion || typeof doc.startViewTransition !== 'function') {
    commitDomTheme();
    return;
  }

  const transition = doc.startViewTransition(() => {
    flushSync(() => {
      commitDomTheme();
    });
  });

  transition.ready
    .then(() => {
      const keyframes: Keyframe[] = [];
      const steps = 16;
      for (let s = 0; s <= steps; s++) {
        const p = s / steps;
        keyframes.push({
          offset: p,
          clipPath: buildDiagonalWavePolygon(p),
        });
      }

      document.documentElement.animate(keyframes, {
        duration: TRANSITION_DURATION_MS,
        easing: TRANSITION_EASING,
        pseudoElement: '::view-transition-new(root)',
      });
    })
    .catch(() => {
      // View transition can be cancelled by rapid toggles; DOM theme is already applied.
    });
}
