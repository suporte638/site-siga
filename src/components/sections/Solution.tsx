import { useGSAP } from '@gsap/react';
import { IonIcon } from '@ionic/react';
import { motion } from 'motion/react';
import type { Variants } from 'motion/react';
import { useRef } from 'react';
import type { ReactElement } from 'react';

import { lifecycle, pillars } from '../../data/content';
import { gsap, useScroll } from '../../lib/scroll';
import SectionHeading from '../SectionHeading';

const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

export default function Solution(): ReactElement {
  const timeline = useRef<HTMLOListElement>(null);
  const { scroller } = useScroll();

  // Linha do ciclo de vida que se preenche com a rolagem; cada etapa "acende" ao ser alcançada.
  useGSAP(
    () => {
      if (!scroller) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '.lifecycle__progress',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: timeline.current, start: 'top 70%', end: 'bottom 60%', scrub: 0.6 },
          },
        );
        gsap.utils.toArray<HTMLElement>('.lifecycle__step').forEach((step) => {
          gsap.from(step.querySelector('.lifecycle__card'), {
            x: 40,
            autoAlpha: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: step, start: 'top 80%', once: true },
          });
          gsap.to(step, {
            scrollTrigger: {
              trigger: step,
              start: 'top 62%',
              toggleClass: { targets: step, className: 'is-active' },
            },
          });
        });
      });
      mm.add('(prefers-reduced-motion: reduce)', () => {
        gsap.set('.lifecycle__progress', { scaleY: 1 });
        gsap.utils.toArray<HTMLElement>('.lifecycle__step').forEach((s) => s.classList.add('is-active'));
      });
      return () => mm.revert();
    },
    { scope: timeline, dependencies: [scroller] },
  );

  return (
    <section id="solucao" className="section section--white">
      <div className="container">
        <SectionHeading
          eyebrow="Solução"
          title="Mais visibilidade, menos esforço, mais controle."
          lead="Da senha ao último exame, cada etapa fica visível, registrada e mensurável."
        />

        <motion.ul
          className="pillars"
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          {pillars.map((p) => (
            <motion.li key={p.title} className="pillar" variants={item} whileHover={{ y: -6 }}>
              <span className="pillar__icon">
                <IonIcon icon={p.icon} />
              </span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </motion.li>
          ))}
        </motion.ul>

        <div className="lifecycle">
          <div className="lifecycle__intro">
            <SectionHeading
              eyebrow="Visão geral"
              title="Ciclo de vida do atendimento"
              lead="Seis etapas conectadas, da recepção à gestão — tudo em tempo real."
            />
          </div>

          <ol ref={timeline} className="lifecycle__list">
            <span className="lifecycle__track" aria-hidden="true">
              <span className="lifecycle__progress" />
            </span>
            {lifecycle.map((step, i) => (
              <li key={step.title} className="lifecycle__step">
                <span className="lifecycle__dot" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="lifecycle__card">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
