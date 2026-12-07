import { IonIcon } from '@ionic/react';
import { animate, createTimeline, splitText, stagger } from 'animejs';
import { volumeHighOutline } from 'ionicons/icons';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import type { ReactElement } from 'react';

import tvFoto1 from '../../assets/screens/tv-foto-1.jpeg';
import tvFoto2 from '../../assets/screens/tv-foto-2.jpeg';
import { tvPanel } from '../../data/content';
import { prefersReducedMotion } from '../../lib/scroll';

const CALL_INTERVAL = 5200; // "pausa de 5 segundos" entre chamadas

/** Simulação do Painel TV — animada com anime.js. */
export default function TvPanel(): ReactElement {
  const root = useRef<HTMLDivElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const [idx, setIdx] = useState(0);
  const [active, setActive] = useState(false);
  const calls = tvPanel.demoCalls;
  const current = calls[idx % calls.length];
  const history = [1, 2, 3].map((n) => calls[(idx - n + calls.length * 10) % calls.length]);

  // Só anima quando o painel está visível.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Cada nova chamada: alerta sonoro (ondas), flash do painel e nome letra a letra.
  useEffect(() => {
    const el = screen.current;
    if (!el || !active) return;
    if (prefersReducedMotion()) {
      const t = window.setTimeout(() => setIdx((i) => i + 1), CALL_INTERVAL);
      return () => window.clearTimeout(t);
    }

    const name = el.querySelector<HTMLElement>('.tv__name')!;
    const split = splitText(name, { chars: true });

    const tl = createTimeline({ defaults: { ease: 'outExpo' } })
      .add(el.querySelector('.tv__main')!, { backgroundColor: ['#3a7fe0', '#1f5fc4'], scale: [0.97, 1], duration: 700 })
      .add(
        el.querySelectorAll('.tv__label, .tv__senha'),
        { opacity: [0, 1], y: [-14, 0], delay: stagger(80), duration: 600 },
        0,
      )
      .add(
        split.chars,
        { opacity: [0, 1], y: ['60%', '0%'], rotateX: [-80, 0], delay: stagger(35), duration: 800 },
        150,
      )
      .add(
        el.querySelectorAll('.tv__room > *'),
        { opacity: [0, 1], y: [12, 0], delay: stagger(90), duration: 600 },
        450,
      );

    const waves = animate(el.querySelectorAll('.tv__wave'), {
      scale: [0.6, 2.4],
      opacity: [0.7, 0],
      delay: stagger(220),
      duration: 1400,
      ease: 'outQuad',
      loop: 2,
    });

    const next = window.setTimeout(() => setIdx((i) => i + 1), CALL_INTERVAL);
    return () => {
      window.clearTimeout(next);
      tl.revert();
      waves.revert();
      split.revert();
    };
  }, [idx, active]);

  return (
    <div ref={root} className="tv">
      <div className="tv__copy">
        <span className="eyebrow">Visualização</span>
        <h3 className="tv__title">Painel TV</h3>
        <p>Uma única TV para recepção e especialidades. O painel orienta o paciente até o lugar certo.</p>
        <ul className="tv__features">
          {tvPanel.features.map((f) => (
            <li key={f}>
              <IonIcon icon={volumeHighOutline} />
              {f}
            </li>
          ))}
        </ul>
        <div className="tv__photos">
          <img src={tvFoto1} alt="Painel TV instalado na recepção da clínica" loading="lazy" />
          <img src={tvFoto2} alt="Painel TV exibindo chamada em sala de espera" loading="lazy" />
        </div>
      </div>

      <div className="tv__device" aria-label="Demonstração do painel de chamadas">
        <div ref={screen} className="tv__screen" aria-live="polite">
          <div className="tv__main">
            <span className="tv__waves" aria-hidden="true">
              <i className="tv__wave" />
              <i className="tv__wave" />
              <i className="tv__wave" />
            </span>
            <span className="tv__label">Senha atual</span>
            <span className="tv__senha">{current.senha}</span>
            <span key={`n-${idx}`} className="tv__name">
              {current.nome}
            </span>
            <span className="tv__room">
              <strong>{current.sala}</strong>
              <em>{current.andar}</em>
            </span>
          </div>
          <aside className="tv__history">
            <span className="tv__history-title">Últimas chamadas</span>
            <ul>
              <AnimatePresence initial={false}>
                {history.map((c, i) => (
                  <motion.li
                    key={`${idx}-${i}`}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1 - i * 0.22, x: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.05 }}
                  >
                    <b>{c.senha}</b>
                    <span>{c.sala}</span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          </aside>
        </div>
        <span className="tv__stand" aria-hidden="true" />
        <p className="tv__note">Demonstração com dados fictícios.</p>
      </div>
    </div>
  );
}
