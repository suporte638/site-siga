import { useGSAP } from '@gsap/react';
import { IonButton, IonIcon } from '@ionic/react';
import { arrowForward } from 'ionicons/icons';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import type { ReactElement } from 'react';

import { hero } from '../../data/content';
import { gsap, prefersReducedMotion, SplitText, useScroll } from '../../lib/scroll';

// Three.js só é baixado quando o hero é montado (code splitting).
const HeroScene = lazy(() => import('./HeroScene'));

function useMediaQuery(query: string) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return match;
}

export default function Hero(): ReactElement {
  const root = useRef<HTMLElement>(null);
  const { scroller, scrollToSection } = useScroll();
  const compact = useMediaQuery('(max-width: 767px)');
  const [visible, setVisible] = useState(true);
  const reduced = prefersReducedMotion();

  // Pausa o WebGL quando o hero sai da tela (economiza bateria no celular).
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Entrada
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', (ctx) => {
        let split: SplitText | undefined;
        let cancelled = false;
        // Esconde o texto até a fonte carregar: dividir as linhas antes disso quebra o título.
        gsap.set('.hero__copy', { autoAlpha: 0 });
        document.fonts.ready.then(() =>
          ctx.add(() => {
            if (cancelled) return;
            gsap.set('.hero__copy', { autoAlpha: 1 });
            split = SplitText.create('.hero__title', { type: 'lines,words', mask: 'lines' });
            intro(split);
          }),
        );
        return () => {
          cancelled = true;
          split?.revert();
        };
      });

      function intro(split: SplitText) {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, delay: 0.15 });
        tl.from('.hero__accent', { scaleY: 0, transformOrigin: 'top', duration: 1.1, ease: 'power4.inOut' })
          .from('.hero__eyebrow', { y: 16, autoAlpha: 0, duration: 0.7 }, '<0.3')
          .from(split.words, { yPercent: 120, duration: 1.1, stagger: 0.035 }, '<0.1')
          .from('.hero__subtitle', { y: 20, autoAlpha: 0, duration: 0.9 }, '<0.5')
          .from('.hero__actions > *', { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.08 }, '<0.15')
          .from('.hero__tagline li', { y: 10, autoAlpha: 0, duration: 0.6, stagger: 0.1 }, '<0.2')
          .from('.hero__scene', { autoAlpha: 0, scale: 0.92, duration: 1.6, ease: 'power3.out' }, 0.2)
          .from('.hero__scroll', { autoAlpha: 0, y: -10, duration: 0.6 }, '-=0.6');
      }
      return () => mm.revert();
    },
    { scope: root },
  );

  // Parallax ao rolar
  useGSAP(
    () => {
      if (!scroller) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
        gsap.to('.hero__inner', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: st });
        gsap.to('.hero__scene', { yPercent: 14, scale: 0.94, ease: 'none', scrollTrigger: st });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [scroller] },
  );

  const frameloop = reduced ? 'demand' : visible ? 'always' : 'never';

  return (
    <section id="topo" ref={root} className="hero" aria-labelledby="hero-title">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__glow hero__glow--a" />
        <div className="hero__glow hero__glow--b" />
        <div className="hero__grid" />
      </div>
      <span className="hero__accent" aria-hidden="true" />

      <div className="hero__scene" aria-hidden="true">
        <Suspense fallback={null}>
          <HeroScene frameloop={frameloop} compact={compact} />
        </Suspense>
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="hero__eyebrow eyebrow eyebrow--on-dark">{hero.eyebrow}</span>
          <h1 id="hero-title" className="hero__title">
            {hero.title}
          </h1>
          <p className="hero__subtitle">{hero.subtitle}</p>
          <div className="hero__actions">
            <IonButton shape="round" size="large" onClick={() => scrollToSection('solucao')}>
              Conheça a solução
              <IonIcon slot="end" icon={arrowForward} />
            </IonButton>
            <IonButton
              shape="round"
              size="large"
              fill="outline"
              color="light"
              onClick={() => scrollToSection('clientes')}
            >
              Quem já utiliza
            </IonButton>
          </div>
          <ul className="hero__tagline">
            {hero.tagline.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>

      <button
        className="hero__scroll"
        onClick={() => scrollToSection('quem-somos')}
        aria-label="Rolar para a próxima seção"
      >
        <span />
      </button>
    </section>
  );
}
