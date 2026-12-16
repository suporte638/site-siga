import { IonIcon } from '@ionic/react';
import { logoWhatsapp } from 'ionicons/icons';
import type { ReactElement } from 'react';

import { contact, isPending } from '../data/content';
import { useScroll } from '../lib/scroll';

/** Botão flutuante do WhatsApp, fixo no canto da tela. */
export default function WhatsAppFab(): ReactElement {
  const { scrollToSection } = useScroll();
  const number = contact.whatsapp.replace(/\D/g, '');

  if (isPending(contact.whatsapp)) {
    // Sem número ainda: leva para a seção de contato
    return (
      <button
        className="whatsapp-fab"
        aria-label="Fale conosco pelo WhatsApp"
        onClick={() => scrollToSection('contato')}
      >
        <IonIcon icon={logoWhatsapp} aria-hidden="true" />
      </button>
    );
  }

  return (
    <a
      className="whatsapp-fab"
      href={`https://wa.me/${number}`}
      target="_blank"
      rel="noopener"
      aria-label="Fale conosco pelo WhatsApp"
    >
      <IonIcon icon={logoWhatsapp} aria-hidden="true" />
    </a>
  );
}
