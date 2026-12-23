import { IonIcon } from '@ionic/react';
import { motion } from 'motion/react';
import type { ReactElement } from 'react';

import { scheduling } from '../../data/content';
import ModuleBanner from '../ModuleBanner';
import SectionHeading from '../SectionHeading';

const ease = [0.22, 1, 0.36, 1] as const;

export default function ScheduleModule(): ReactElement {
  return (
    <section id="agendamento" className="section section--white">
      <ModuleBanner index={3} title="Gestão do Agendamento" />

      <div className="container">
        <SectionHeading
          eyebrow={scheduling.eyebrow}
          title={scheduling.title}
          lead={
            <>
              <span className="impact-line">
                {scheduling.impact[0]}
                <strong>{scheduling.impact[1]}</strong>
                {scheduling.impact[2]}
              </span>
              {scheduling.lead}
            </>
          }
        />

        <p className="pillars__intro">{scheduling.viewsIntro}</p>
        <ul className="views">
          {scheduling.views.map((v, i) => (
            <motion.li
              key={v.title}
              className="view-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
            >
              <span className="view-card__icon">
                <IonIcon icon={v.icon} />
              </span>
              <div>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="container">
        <h3 className="journey__title">{scheduling.journeyTitle}</h3>
        <ol className="journey">
          {scheduling.journey.map((step, i) => (
            <motion.li
              key={step.title}
              className="journey__step"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease }}
            >
              <span className="journey__marker">
                <IonIcon icon={step.icon} />
                <em>{String(i + 1).padStart(2, '0')}</em>
              </span>
              <h4>{step.title}</h4>
              <p>{step.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
