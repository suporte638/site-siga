import { useGSAP } from '@gsap/react';
import { IonIcon } from '@ionic/react';
import { animate } from 'animejs';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import type { PointerEvent, ReactElement } from 'react';
import { useRef } from 'react';

import { caseStudy, differentials, roadmap } from '../../data/content';
import { gsap, prefersReducedMotion, useInViewOnce, useScroll } from '../../lib/scroll';
import SectionHeading from '../SectionHeading';

/** Card com inclinação 3D e brilho que segue o cursor (motion). */
function TiltCard({ index, title, text }: { index: number; title: string; text: string }) {
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const srx = useSpring(rx, { stiffness: 220, damping: 18 });
  const sry = useSpring(ry, { stiffness: 220, damping: 18 });
  const glow = useMotionTemplate`radial-gradient(420px circle at ${gx}% ${gy}%, rgb(31 95 196 / 12%), transparent 60%)`;

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 10);
    rx.set((0.5 - py) * 10);
    gx.set(px * 100);
    gy.set(py * 100);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.li
      className="diff-card"
      style={{ rotateX: srx, rotateY: sry, backgroundImage: glow }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="diff-card__num">{String(index + 1).padStart(2, '0')}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.li>
  );
}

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

export default function Results(): ReactElement {
  return (
    <section id="resultados" className="section section--white">
      <div className="container">
        <SectionHeading eyebrow="Diferenciais" title="Uma solução personalizável, flexível e amigável" />
        <ul className="diff-grid">
          {differentials.map((d, i) => (
            <TiltCard key={d.title} index={i} title={d.title} text={d.text} />
          ))}
        </ul>
      </div>

      <div className="container">
        <CaseStudy />
      </div>

      <div className="container">
        <SectionHeading eyebrow="Roadmap" title="Próximos passos do produto" />
        <motion.ul
          className="roadmap"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        >
          {roadmap.map((r) => (
            <motion.li
              key={r.title}
              className="roadmap__item"
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            >
              <span className="roadmap__icon">
                <IonIcon icon={r.icon} />
              </span>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
              <span className="roadmap__tag">Em breve</span>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
