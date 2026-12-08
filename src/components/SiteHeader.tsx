import { IonButton, IonHeader, IonIcon, IonMenuToggle, IonToolbar } from '@ionic/react';
import { logInOutline, menu } from 'ionicons/icons';
import { motion } from 'motion/react';
import type { ReactElement } from 'react';

import logoDark from '../assets/brand/logo-dark.png';
import logoWhite from '../assets/brand/logo-white.png';
import { contact, nav } from '../data/content';
import { useScroll } from '../lib/scroll';

type Props = { solid: boolean; active: string };

export default function SiteHeader({ solid, active }: Props): ReactElement {
  const { scrollToSection } = useScroll();

  return (
    <IonHeader className={`site-header ${solid ? 'is-solid' : ''}`} translucent>
      <IonToolbar>
        <div className="site-header__inner container">
          <button className="site-header__brand" onClick={() => scrollToSection('topo')} aria-label="SIGA · início">
            <img src={solid ? logoDark : logoWhite} alt="SIGA Gestão Integrada" width={124} height={42} />
          </button>

          <nav className="site-header__nav" aria-label="Seções">
            {nav.map((item) => (
              <button
                key={item.id}
                className={`site-header__link ${active === item.id ? 'is-active' : ''}`}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    className="site-header__indicator"
                    layoutId="nav-indicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </button>
            ))}
          </nav>

          <IonButton
            className="site-header__login"
            shape="round"
            fill="outline"
            href={contact.supportUrl || undefined}
            target="_blank"
            rel="noopener"
            title="Acesse o sistema de gestão para abrir e acompanhar chamados"
          >
            <IonIcon slot="start" icon={logInOutline} />
            Suporte
          </IonButton>

          <IonButton className="site-header__cta" shape="round" onClick={() => scrollToSection('contato')}>
            Fale com a gente
          </IonButton>

          <IonMenuToggle menu="site-menu" autoHide={false} className="site-header__toggle">
            <IonButton fill="clear" aria-label="Abrir menu">
              <IonIcon slot="icon-only" icon={menu} />
            </IonButton>
          </IonMenuToggle>
        </div>
      </IonToolbar>
    </IonHeader>
  );
}
