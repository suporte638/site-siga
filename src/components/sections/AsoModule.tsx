import { useGSAP } from '@gsap/react';
import { IonIcon } from '@ionic/react';
import { checkmarkCircle } from 'ionicons/icons';
import { motion } from 'motion/react';
import { useRef } from 'react';
import type { ReactElement } from 'react';

import gestaoAso from '../../assets/screens/gestao-aso.jpeg';
import { asoMotivators, asoResult, clientExperience, impact } from '../../data/content';
import { gsap, useScroll } from '../../lib/scroll';
import ModuleBanner from '../ModuleBanner';
import SectionHeading from '../SectionHeading';

export default function AsoModule(): ReactElement {
  const root = useRef<HTMLElement>(null);
  const { scroller } = useScroll();

  useGSAP(
    () => {
      if (!scroller) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        // Cards dos motivadores entram em cascata
        gsap.from('.motivator', {
          y: 50,
          autoAlpha: 0,
          duration: 0.9,
          ease: 'expo.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '.motivators', start: 'top 80%', once: true },
        });
        // Tela do ASO com parallax e leve rotação
        gsap.fromTo(
          '.aso-screen',
          { yPercent: 8, rotateX: 10 },
          {
            yPercent: -6,
            rotateX: 0,
            ease: 'none',
            scrollTrigger: { trigger: '.aso-screen', start: 'top bottom', end: 'bottom 40%', scrub: true },
          },
        );
        // Faixa de resultado "varre" a tela
        gsap.from('.result-strip', {
          clipPath: 'inset(0 100% 0 0 round 16px)',
          duration: 1.2,
          ease: 'power4.inOut',
          scrollTrigger: { trigger: '.result-strip', start: 'top 85%', once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [scroller] },
  );

  return (
    <section id="aso" ref={root} className="section section--soft">
      <ModuleBanner index={2} title="Gestão de ASO" />

      <div className="container">
        <SectionHeading eyebrow="Motivadores" title="Otimizar a gestão e ganhar eficiência" />

        <ol className="motivators">
          {asoMotivators.map((m, i) => (
            <li key={m.title} className="motivator">
              <span className="motivator__num">{String(i + 1).padStart(2, '0')}</span>
              <h3>{m.title}</h3>
              <p>{m.text}</p>
            </li>
          ))}
        </ol>

        <p className="result-strip">
          <strong>Resultado:</strong> {asoResult}
        </p>

        <div className="aso-screen-wrap">
          <div className="screen aso-screen">
            <div className="screen__bar" aria-hidden="true">
              <span />
              <span />
              <span />
              <em>siga · gestão de aso</em>
            </div>
            <div className="screen__view">
              <img src={gestaoAso} alt="Dashboard de Gestão de ASO do SIGA" loading="lazy" />
            </div>
          </div>
        </div>

        <div className="impact">
          <div>
            <SectionHeading eyebrow="SIGA" title="Impacto para o negócio" />
            <ul className="impact__list">
              {impact.map((it, i) => (
                <motion.li
                  key={it.title}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.6, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="impact__icon">
                    <IonIcon icon={it.icon} />
                  </span>
                  <strong>{it.title}</strong>
                  <span>{it.text}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          <motion.aside
            className="experience"
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3>{clientExperience.title}</h3>
            <ul>
              {clientExperience.items.map((x) => (
                <li key={x}>
                  <IonIcon icon={checkmarkCircle} />
                  {x}
                </li>
              ))}
            </ul>
            <p>{clientExperience.closing}</p>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
