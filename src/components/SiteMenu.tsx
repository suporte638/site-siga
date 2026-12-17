import { IonButton, IonContent, IonIcon, IonMenu, IonMenuToggle } from '@ionic/react';
import type { IonMenu as IonMenuType } from '@ionic/react';
import { close, logInOutline } from 'ionicons/icons';
import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import type { ComponentRef, ReactElement } from 'react';

import logoWhite from '../assets/brand/logo-white.png';
import { contact, flatNav, modules } from '../data/content';
import { useScroll } from '../lib/scroll';

/** Menu lateral para celular (IonMenu desliza por cima do conteúdo). */
export default function SiteMenu(): ReactElement {
  const { scrollToSection } = useScroll();
  const menuRef = useRef<ComponentRef<typeof IonMenuType>>(null);
  const [open, setOpen] = useState(false);

  const go = async (id: string) => {
    await menuRef.current?.close();
    scrollToSection(id);
  };

  return (
    <IonMenu
      ref={menuRef}
      menuId="site-menu"
      contentId="main"
      side="end"
      type="overlay"
      className="site-menu"
      onIonWillOpen={() => setOpen(true)}
      onIonDidClose={() => setOpen(false)}
    >
      <IonContent>
        <div className="site-menu__inner">
          <div className="site-menu__top">
            <img src={logoWhite} alt="SIGA" width={112} height={38} />
            <IonMenuToggle menu="site-menu" autoHide={false}>
              <IonButton fill="clear" color="light" aria-label="Fechar menu">
                <IonIcon slot="icon-only" icon={close} />
              </IonButton>
            </IonMenuToggle>
          </div>

          <ul className="site-menu__list">
            {[...flatNav, { id: 'contato', label: 'Fale com a gente' }].map((item, i) => (
              <motion.li
                key={item.id}
                initial={false}
                animate={open ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
                transition={{ delay: open ? 0.08 + i * 0.05 : 0, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <button
                  className={modules.some((m) => m.id === item.id) ? 'is-sub' : undefined}
                  onClick={() => go(item.id)}
                >
                  <span className="site-menu__index">{String(i + 1).padStart(2, '0')}</span>
                  {item.label}
                </button>
              </motion.li>
            ))}
          </ul>

          <IonButton
            className="site-menu__login"
            expand="block"
            shape="round"
            href={contact.supportUrl || undefined}
            target="_blank"
            rel="noopener"
          >
            <IonIcon slot="start" icon={logInOutline} />
            Suporte · Abrir chamado
          </IonButton>

          <p className="site-menu__foot">Uma plataforma modular que conecta processos e impulsiona resultados.</p>
        </div>
      </IonContent>
    </IonMenu>
  );
}
