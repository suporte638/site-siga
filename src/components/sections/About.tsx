import { motion } from 'motion/react';
import type { ReactElement } from 'react';

import { about } from '../../data/content';
import SectionHeading from '../SectionHeading';

const ease = [0.22, 1, 0.36, 1] as const;

export default function About(): ReactElement {
  return (
    <section id="quem-somos" className="section section--soft">
      <div className="container about">
        <SectionHeading eyebrow="Quem Somos" title={about.title} />

        <div className="about__body">
          {about.paragraphs.map((p, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease }}
            >
              {p}
            </motion.p>
          ))}

          <motion.blockquote
            className="about__goal"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, ease }}
          >
            {about.goal}
          </motion.blockquote>
        </div>
      </div>
    </section>
  );
}
