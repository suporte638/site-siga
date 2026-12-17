import { IonIcon } from '@ionic/react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'motion/react';
import type { Variants } from 'motion/react';
import type { PointerEvent, ReactElement } from 'react';

import { differentials, pillars, solution } from '../../data/content';
import SectionHeading from '../SectionHeading';

const ease = [0.22, 1, 0.36, 1] as const;
const list: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const item: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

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
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease }}
    >
      <span className="diff-card__num">{String(index + 1).padStart(2, '0')}</span>
      <h3>{title}</h3>
      <p>{text}</p>
    </motion.li>
  );
}

export default function Solution(): ReactElement {
  return (
    <section id="solucao" className="section section--white">
      <div className="container">
        <SectionHeading eyebrow="Solução" title={solution.title} lead={solution.lead} />
        <p className="pillars__intro">{solution.intro}</p>

        <motion.ul
          className="pillars pillars--4"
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
      </div>

      <div className="container">
        <SectionHeading eyebrow="Diferenciais" title="Uma solução personalizável, flexível e amigável" />
        <ul className="diff-grid">
          {differentials.map((d, i) => (
            <TiltCard key={d.title} index={i} title={d.title} text={d.text} />
          ))}
        </ul>
      </div>
    </section>
  );
}
