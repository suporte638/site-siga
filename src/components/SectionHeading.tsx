import { useGSAP } from '@gsap/react';
import { useRef } from 'react';
import type { ReactElement, ReactNode } from 'react';

import { gsap, SplitText, useScroll } from '../lib/scroll';

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
};

/** Título de seção com revelação palavra a palavra (GSAP SplitText + ScrollTrigger). */
export default function SectionHeading({ eyebrow, title, lead, align = 'left', tone = 'light' }: Props): ReactElement {
  const ref = useRef<HTMLDivElement>(null);
  const { scroller } = useScroll();

  useGSAP(
    () => {
      if (!scroller || !ref.current) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const split = SplitText.create(ref.current!.querySelector('h2')!, { type: 'words', mask: 'words' });
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } });
        tl.from(ref.current!.querySelector('.eyebrow'), {
          y: 12,
          autoAlpha: 0,
          duration: 0.5,
          ease: 'power3.out',
        }).from(split.words, { yPercent: 110, duration: 0.8, ease: 'expo.out', stagger: 0.04 }, '<0.1');
        const lead = ref.current!.querySelector('.section-heading__lead');
        if (lead) tl.from(lead, { y: 16, autoAlpha: 0, duration: 0.6, ease: 'power3.out' }, '<0.3');
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref, dependencies: [scroller] },
  );

  return (
    <div ref={ref} className={`section-heading section-heading--${align} section-heading--${tone}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {lead && <p className="section-heading__lead">{lead}</p>}
    </div>
  );
}
