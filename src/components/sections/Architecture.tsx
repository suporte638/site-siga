import { animate, createDrawable, createTimeline, stagger } from 'animejs';
import type { JSAnimation } from 'animejs';
import type { ReactElement } from 'react';

import { architecture } from '../../data/content';
import { prefersReducedMotion, useInViewOnce } from '../../lib/scroll';
import SectionHeading from '../SectionHeading';

type NodeProps = { tag?: string; title: string; caption: string; items: string[]; store: string; variant?: string };

function ArchNode({ tag, title, caption, items, store, variant = '' }: NodeProps) {
  return (
    <div className={`arch-node ${variant}`}>
      {tag && <span className="arch-node__tag">{tag}</span>}
      <div className="arch-node__card">
        <h3>{title}</h3>
        <span className="arch-node__caption">{caption}</span>
        <ul>
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </div>
      <span className="arch-node__store">{store}</span>
    </div>
  );
}

/** Conexão bidirecional com "pacotes" de dados animados (anime.js anima a variável CSS --p). */
function ArchLink({ label, tone }: { label: string; tone: 'blue' | 'orange' }) {
  return (
    <div className={`arch-link arch-link--${tone}`} aria-hidden="true">
      <span className="arch-link__label">{label}</span>
      <span className="arch-link__lane arch-link__lane--fwd">
        <i className="arch-packet arch-packet--fwd" />
        <i className="arch-packet arch-packet--fwd" />
      </span>
      <span className="arch-link__lane arch-link__lane--back">
        <i className="arch-packet arch-packet--back" />
        <i className="arch-packet arch-packet--back" />
      </span>
    </div>
  );
}

export default function Architecture(): ReactElement {
  const { soc, integration, platform } = architecture;

  const ref = useInViewOnce<HTMLDivElement>((el) => {
    const q = <T extends Element>(s: string) => el.querySelectorAll<T>(s);

    if (prefersReducedMotion()) {
      el.classList.add('is-static');
      return;
    }

    const outline = createDrawable(el.querySelector('.arch-platform__outline rect')!);
    const tl = createTimeline({ defaults: { ease: 'outExpo' } })
      .add(q('.arch-node'), { opacity: [0, 1], y: [30, 0], scale: [0.96, 1], delay: stagger(140), duration: 900 })
      .add(q('.arch-link'), { opacity: [0, 1], duration: 600, delay: stagger(120) }, 300)
      .add(outline, { draw: ['0 0', '0 1'], duration: 1600, ease: 'inOutQuart' }, 500)
      .add(q('.arch-platform__tag'), { opacity: [0, 1], y: [-8, 0], duration: 600 }, 1300);

    const loops: JSAnimation[] = [
      animate(q('.arch-packet--fwd'), {
        '--p': [0, 1],
        opacity: [0, 1, 1, 0],
        duration: 1800,
        delay: stagger(900),
        loop: true,
        ease: 'inOutSine',
      }),
      animate(q('.arch-packet--back'), {
        '--p': [1, 0],
        opacity: [0, 1, 1, 0],
        duration: 1800,
        delay: stagger(900, { start: 450 }),
        loop: true,
        ease: 'inOutSine',
      }),
    ];

    return () => {
      tl.revert();
      loops.forEach((l) => l.revert());
    };
  }, 0.25);

  return (
    <section id="arquitetura" className="section section--navy">
      <div className="container">
        <SectionHeading eyebrow="Plataforma" title={architecture.title} lead={architecture.subtitle} tone="dark" />

        <div ref={ref} className="arch">
          <ArchNode {...soc} variant="arch-node--soc" />
          <ArchLink label="Web Service" tone="blue" />
          <ArchNode {...integration} variant="arch-node--int" />
          <ArchLink label="API" tone="orange" />

          <div className="arch-platform">
            <svg className="arch-platform__outline" aria-hidden="true">
              <rect x="1" y="1" />
            </svg>
            <span className="arch-platform__tag">{platform.tag}</span>
            <div className="arch-platform__modules">
              {platform.modules.map((m) => (
                <ArchNode key={m.title} {...m} variant="arch-node--platform" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
