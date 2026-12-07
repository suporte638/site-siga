import { useGSAP } from '@gsap/react';
import { IonButton, IonIcon } from '@ionic/react';
import { arrowForward } from 'ionicons/icons';
import { useRef } from 'react';
import type { ReactElement } from 'react';

import logoWhite from '../../assets/brand/logo-white.png';
import { contact, nav } from '../../data/content';
import { gsap, useScroll } from '../../lib/scroll';

export default function Closing(): ReactElement {
  const root = useRef<HTMLElement>(null);
  const { scroller, scrollToSection } = useScroll();
  const hasContact = Boolean(contact.email || contact.whatsapp);

  useGSAP(
    () => {
      if (!scroller) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } });
        tl.from('.closing__title', { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out' })
          .from(
            '.closing__text, .closing__actions',
            { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
            '<0.2',
          )
          .from('.closing__logo', { scale: 0.8, autoAlpha: 0, duration: 1, ease: 'back.out(1.6)' }, '<0.2');
        gsap.to('.closing__orb', { rotate: 360, duration: 60, repeat: -1, ease: 'none' });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [scroller] },
  );

  return (
    <footer id="contato" ref={root} className="closing">
      <div className="closing__orb" aria-hidden="true" />
      <div className="container closing__inner">
        <h2 className="closing__title">{contact.title}</h2>
        <p className="closing__text">{contact.text}</p>

        <div className="closing__actions">
          {contact.email && (
            <IonButton
              shape="round"
              size="large"
              href={`mailto:${contact.email}?subject=SIGA%20-%20Demonstra%C3%A7%C3%A3o`}
            >
              Solicitar demonstração
              <IonIcon slot="end" icon={arrowForward} />
            </IonButton>
          )}
          {contact.whatsapp && (
            <IonButton
              shape="round"
              size="large"
              fill="outline"
              color="light"
              href={`https://wa.me/${contact.whatsapp}`}
              target="_blank"
              rel="noopener"
            >
              WhatsApp
            </IonButton>
          )}
          {!hasContact && (
            <IonButton shape="round" size="large" onClick={() => scrollToSection('topo')}>
              Voltar ao início
            </IonButton>
          )}
        </div>

        <img
          className="closing__logo"
          src={logoWhite}
          alt="SIGA Gestão Integrada"
          width={240}
          height={80}
          loading="lazy"
        />

        <nav className="closing__nav" aria-label="Rodapé">
          {nav.map((n) => (
            <button key={n.id} onClick={() => scrollToSection(n.id)}>
              {n.label}
            </button>
          ))}
        </nav>
        <p className="closing__copy">
          © {new Date().getFullYear()} SIGA · Gestão Integrada. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
