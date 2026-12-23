import { useGSAP } from '@gsap/react';
import { IonIcon } from '@ionic/react';
import { animate } from 'animejs';
import { chatbubbleEllipsesOutline } from 'ionicons/icons';
import { motion } from 'motion/react';
import type { ReactElement } from 'react';
import { useRef } from 'react';

import { caseStudy, clients, testimonials } from '../../data/content';
import { gsap, prefersReducedMotion, useInViewOnce, useScroll } from '../../lib/scroll';
import SectionHeading from '../SectionHeading';

function CaseStudy() {
  const root = useRef<HTMLDivElement>(null);
  const { scroller } = useScroll();

  // Barras "antes x depois" com GSAP
  useGSAP(
    () => {
      if (!scroller) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } });
        tl.from('.case__bar-fill', {
          scaleX: 0,
          transformOrigin: 'left',
          duration: 1.4,
          ease: 'expo.out',
          stagger: 0.35,
        }).from('.case__cut', { scaleX: 0, transformOrigin: 'right', duration: 0.8, ease: 'power3.out' }, '-=0.6');
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [scroller] },
  );

  // Contador −40% com anime.js
  const counter = useInViewOnce<HTMLSpanElement>((el) => {
    if (prefersReducedMotion()) {
      el.textContent = String(caseStudy.value);
      return;
    }
    const obj = { v: 0 };
    const anim = animate(obj, {
      v: caseStudy.value,
      duration: 2200,
      delay: 500,
      ease: 'outExpo',
      onUpdate: () => {
        el.textContent = String(Math.round(obj.v));
      },
    });
    return () => anim.revert();
  }, 0.6);

  return (
    <div ref={root} className="case">
      <div className="case__head">
        <span className="eyebrow eyebrow--on-dark">{caseStudy.eyebrow}</span>
        <h3>{caseStudy.title}</h3>
      </div>
      <div className="case__chart" role="img" aria-label={`Redução de ${caseStudy.value}% no tempo de permanência`}>
        <div className="case__row">
          <span className="case__label">Antes do SIGA</span>
          <span className="case__bar">
            <span className="case__bar-fill case__bar-fill--before" />
          </span>
        </div>
        <div className="case__row">
          <span className="case__label">Com o SIGA</span>
          <span className="case__bar">
            <span className="case__bar-fill case__bar-fill--after" style={{ width: `${100 - caseStudy.value}%` }} />
            <span className="case__cut" style={{ width: `${caseStudy.value}%` }} />
          </span>
        </div>
      </div>
      <p className="case__value">
        <span aria-hidden="true">−</span>
        <span ref={counter}>0</span>
        <span>%</span>
      </p>
      <p className="case__note">{caseStudy.note}</p>
    </div>
  );
}

export default function Clients(): ReactElement {
  return (
    <section id="clientes" className="section section--soft">
      <div className="container">
        <SectionHeading
          eyebrow="Quem já utiliza"
          title="Resultados reais de quem já usa o SIGA."
          lead="Clínicas que transformaram a gestão da operação com o SIGA."
        />

        <ul className="clients">
          {clients.map((c) => (
            <li key={c.name} className="client-logo">
              {c.logo ? <img src={c.logo} alt={`Logo ${c.name}`} loading="lazy" /> : <span>{c.name}</span>}
            </li>
          ))}
        </ul>

        <CaseStudy />

        {testimonials.length > 0 && (
          <ul className="testimonials">
            {testimonials.map((t, i) => (
              <motion.li
                key={`${t.name}-${i}`}
                className="testimonial"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <IonIcon icon={chatbubbleEllipsesOutline} className="testimonial__icon" aria-hidden="true" />
                <blockquote>{t.quote}</blockquote>
                <p className="testimonial__by">
                  <strong>{t.name}</strong>
                  {[t.role, t.client, t.module].filter(Boolean).join(' · ')}
                </p>
              </motion.li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
