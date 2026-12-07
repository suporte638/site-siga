import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import type { ReactElement } from 'react';

import { gsap, useScroll } from '../lib/scroll';

type Props = { index: number; title: string; eyebrow?: string };

/** Faixa azul de abertura de módulo (como as capas do documento), com parallax no número. */
export default function ModuleBanner({ index, title, eyebrow }: Props): ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const { scroller } = useScroll();

  useGSAP(
    () => {
      if (!scroller) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.module-banner__num',
          { yPercent: 30 },
          {
            yPercent: -30,
            ease: 'none',
            scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: true },
          },
        );
        gsap.from('.module-banner__content > *', {
          y: 30,
          autoAlpha: 0,
          stagger: 0.12,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [scroller] },
  );

  return (
    <div ref={ref} className="module-banner">
      <span className="module-banner__num" aria-hidden="true">
        {String(index).padStart(2, '0')}
      </span>
      <div className="container module-banner__content">
        <span className="eyebrow eyebrow--on-dark">{eyebrow ?? `Módulo ${index}`}</span>
        <h2>{title}</h2>
      </div>
    </div>
  );
}
