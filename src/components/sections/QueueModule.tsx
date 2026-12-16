import { IonIcon } from '@ionic/react';
import { checkmarkCircle } from 'ionicons/icons';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import type { ReactElement } from 'react';

import { featureGroups, queueModule } from '../../data/content';
import type { Feature, FeatureGroup } from '../../data/content';
import ModuleBanner from '../ModuleBanner';
import SectionHeading from '../SectionHeading';

import Lifecycle from './Lifecycle';
import TvPanel from './TvPanel';

const ease = [0.22, 1, 0.36, 1] as const;

function Legend({ legend }: { legend: NonNullable<Feature['legend']> }) {
  return (
    <ul className="legend">
      {legend.map((l) => (
        <li key={l.label} className={`chip chip--${l.tone}`}>
          {l.label}
        </li>
      ))}
    </ul>
  );
}

function Screen({ feature }: { feature: Feature }) {
  return (
    <div className="screen">
      <div className="screen__bar" aria-hidden="true">
        <span />
        <span />
        <span />
        <em>siga · {(feature.screenLabel ?? feature.title).toLowerCase()}</em>
      </div>
      <div className="screen__view">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.img
            key={feature.image}
            src={feature.image}
            alt={`Tela do SIGA: ${feature.title}`}
            loading="lazy"
            initial={{ opacity: 0, scale: 1.04, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
            transition={{ duration: 0.55, ease }}
          />
        </AnimatePresence>
      </div>
    </div>
  );
}

/** Vitrine de telas de uma aba: lista de recursos (quando há mais de um), descrição e tela. */
function Showcase({ group }: { group: FeatureGroup }) {
  const [featureIdx, setFeatureIdx] = useState(0);
  const feature = group.features[featureIdx] ?? group.features[0];
  const multiple = group.features.length > 1;

  return (
    <div className="showcase">
      <div className="showcase__side">
        {multiple && (
          <ul className="showcase__list" role="tablist" aria-label={`Recursos de ${group.label}`}>
            {group.features.map((f, i) => (
              <li key={f.title}>
                <button
                  role="tab"
                  aria-selected={i === featureIdx}
                  className={`showcase__item ${i === featureIdx ? 'is-active' : ''}`}
                  onClick={() => setFeatureIdx(i)}
                >
                  <span className="showcase__num">{String(i + 1).padStart(2, '0')}</span>
                  {f.title}
                </button>
              </li>
            ))}
          </ul>
        )}

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={featureIdx}
            className={`showcase__detail ${multiple ? '' : 'showcase__detail--solo'}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease }}
          >
            <h3>{feature.title}</h3>
            {feature.description && <p className="showcase__desc">{feature.description}</p>}
            {feature.points && (
              <ul className="ticks">
                {feature.points.map((p, i) => (
                  <motion.li
                    key={p}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + i * 0.06, duration: 0.4, ease }}
                  >
                    <IonIcon icon={checkmarkCircle} />
                    {p}
                  </motion.li>
                ))}
              </ul>
            )}
            {feature.legend && <Legend legend={feature.legend} />}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="showcase__screen">
        <Screen feature={feature} />
      </div>
    </div>
  );
}

export default function QueueModule(): ReactElement {
  const [groupId, setGroupId] = useState(featureGroups[0].id);
  const group = featureGroups.find((g) => g.id === groupId)!;

  return (
    <section id="filas" className="section section--soft">
      <ModuleBanner index={1} title="Gestão de Filas" />

      <div className="container">
        <SectionHeading eyebrow="Recursos" title={queueModule.title} lead={queueModule.lead} />

        <div className="tabs" role="tablist" aria-label="Áreas do módulo">
          {featureGroups.map((g) => (
            <button
              key={g.id}
              role="tab"
              aria-selected={g.id === groupId}
              className={`tabs__tab ${g.id === groupId ? 'is-active' : ''}`}
              onClick={() => setGroupId(g.id)}
            >
              {g.id === groupId && (
                <motion.span
                  className="tabs__pill"
                  layoutId="tab-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <IonIcon icon={g.icon} />
              <span>{g.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={groupId}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease }}
          >
            {group.kind === 'panel' ? <TvPanel /> : <Showcase group={group} />}
          </motion.div>
        </AnimatePresence>

        <Lifecycle />
      </div>
    </section>
  );
}
