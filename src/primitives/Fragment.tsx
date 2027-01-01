import { useRef, type CSSProperties, type ReactNode } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useSlidePlayback } from '@/components/SlideContext';

gsap.registerPlugin(useGSAP);

export function Fragment({
  index,
  children,
  effect = 'fade-up',
  focusMode = 'keep',
  className = '',
  style,
}: {
  /** 1-indexed beat number when this fragment becomes visible (0 = always visible on initial slide load). */
  index: number;
  children: ReactNode;
  effect?: 'fade-up' | 'fade' | 'scale';
  /** 'keep' = stays bright; 'highlight' = emphasizes current beat and subtly dims earlier beats. */
  focusMode?: 'keep' | 'highlight';
  className?: string;
  style?: CSSProperties;
}) {
  const { mode, fragmentStep, reducedMotion } = useSlidePlayback();
  const elRef = useRef<HTMLDivElement>(null);

  const allRevealed = mode === 'reference' || fragmentStep >= 999;
  const isVisible = allRevealed || fragmentStep >= index;
  const isCurrent = !allRevealed && mode === 'slide' && fragmentStep === index && index > 0;
  const isPastDimmed =
    !allRevealed && mode === 'slide' && focusMode === 'highlight' && fragmentStep > index && index > 0;

  useGSAP(
    () => {
      const el = elRef.current;
      if (!el) return;
      if (allRevealed) {
        gsap.set(el, {
          opacity: 1,
          y: 0,
          scale: 1,
          filter: 'none',
          pointerEvents: 'auto',
        });
        return;
      }

      const dur = reducedMotion ? 0 : 0.28;
      if (!isVisible) {
        gsap.set(el, {
          opacity: 0.08,
          y: effect === 'fade-up' ? 12 : 0,
          scale: effect === 'scale' ? 0.96 : 1,
          pointerEvents: 'none',
          filter: 'blur(1.5px)',
        });
      } else {
        gsap.to(el, {
          opacity: isPastDimmed ? 0.62 : 1,
          y: 0,
          scale: 1,
          filter: 'blur(0px)',
          pointerEvents: 'auto',
          duration: dur,
          ease: 'power2.out',
          overwrite: 'auto',
        });
      }
    },
    { dependencies: [isVisible, isPastDimmed, mode, reducedMotion] }
  );

  return (
    <div
      ref={elRef}
      className={`fragment-unit ${isCurrent ? 'fragment-current' : ''} ${className}`}
      style={style}
      aria-hidden={!isVisible}
    >
      {children}
    </div>
  );
}
