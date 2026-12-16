import { useGSAP } from '@gsap/react';
import { IonButton, IonIcon } from '@ionic/react';
import { arrowForward, logoWhatsapp } from 'ionicons/icons';
import { useRef } from 'react';
import type { ReactElement } from 'react';

import { contact, invite, isPending } from '../../data/content';
import { gsap, useScroll } from '../../lib/scroll';

/** Convite final: chama quem gostou da apresentação para falar com o time. */
export default function Invite(): ReactElement {
  const root = useRef<HTMLElement>(null);
  const { scroller, scrollToSection } = useScroll();
  const hasWhatsapp = !isPending(contact.whatsapp);

  useGSAP(
    () => {
      if (!scroller) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } });
        tl.from('.invite .eyebrow', { y: 20, autoAlpha: 0, duration: 0.8, ease: 'power3.out' })
          .from('.invite__title', { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out' }, '<0.1')
          .from(
            '.invite__text, .invite__actions',
            { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
            '<0.2',
          );
        gsap.to('.invite__orb', { rotate: 360, duration: 60, repeat: -1, ease: 'none' });
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [scroller] },
  );

  return (
    <section ref={root} className="invite" aria-labelledby="invite-title">
      <div className="invite__orb" aria-hidden="true" />
      <div className="container invite__inner">
        <span className="eyebrow eyebrow--on-dark">{invite.eyebrow}</span>
        <h2 id="invite-title" className="invite__title">
          {invite.title}
        </h2>
        <p className="invite__text">{invite.text}</p>

        <div className="invite__actions">
          <IonButton shape="round" size="large" onClick={() => scrollToSection('contato')}>
            {invite.primary}
            <IonIcon slot="end" icon={arrowForward} />
          </IonButton>
          <IonButton
            shape="round"
            size="large"
            fill="outline"
            color="light"
            {...(hasWhatsapp
              ? { href: `https://wa.me/${contact.whatsapp.replace(/\D/g, '')}`, target: '_blank', rel: 'noopener' }
              : { onClick: () => scrollToSection('contato') })}
          >
            <IonIcon slot="start" icon={logoWhatsapp} />
            {invite.secondary}
          </IonButton>
        </div>
      </div>
    </section>
  );
}
