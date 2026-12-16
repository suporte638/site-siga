import { IonButton, IonHeader, IonIcon, IonMenuToggle, IonToolbar } from '@ionic/react';
import { chevronDown, logInOutline, menu } from 'ionicons/icons';
import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { createPortal } from 'react-dom';

import logoDark from '../assets/brand/logo-dark.png';
import logoWhite from '../assets/brand/logo-white.png';
import { contact, nav } from '../data/content';
import type { NavItem } from '../data/content';
import { useScroll } from '../lib/scroll';

type Props = { solid: boolean; active: string };

type GroupProps = {
  item: NavItem;
  active: string;
  isActive: boolean;
  indicator: ReactNode;
  onSelect: (id: string) => void;
};

/**
 * Item com submenu. O submenu vai para o <body> (portal) porque o ion-toolbar
 * corta o que passa da sua altura (overflow: hidden no shadow DOM).
 */
function NavGroup({ item, active, isActive, indicator, onSelect }: GroupProps): ReactElement {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ left: 0, top: 0 });
  const button = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLUListElement>(null);

  const show = () => {
    const r = button.current?.getBoundingClientRect();
    if (r) setPos({ left: r.left + r.width / 2, top: r.bottom + 6 });
    setOpen(true);
  };

  return (
    <div
      className={`site-header__group ${open ? 'is-open' : ''}`}
      onMouseEnter={show}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        const next = e.relatedTarget as Node | null;
        if (!e.currentTarget.contains(next) && !menu.current?.contains(next)) setOpen(false);
      }}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <button
        ref={button}
        className={`site-header__link ${isActive ? 'is-active' : ''}`}
        aria-haspopup="true"
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : show())}
      >
        {item.label}
        <IonIcon icon={chevronDown} className="site-header__chevron" aria-hidden="true" />
        {indicator}
      </button>
      {createPortal(
        <ul ref={menu} className={`site-header__submenu ${open ? 'is-open' : ''}`} style={pos}>
          {item.children?.map((c) => (
            <li key={c.id}>
              <button
                className={active === c.id ? 'is-active' : ''}
                tabIndex={open ? 0 : -1}
                onClick={() => {
                  setOpen(false);
                  onSelect(c.id);
                }}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>,
        document.body,
      )}
    </div>
  );
}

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
            {nav.map((item) => {
              const isActive = active === item.id || !!item.children?.some((c) => c.id === active);
              const indicator = isActive && (
                <motion.span
                  className="site-header__indicator"
                  layoutId="nav-indicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              );
              if (!item.children) {
                return (
                  <button
                    key={item.id}
                    className={`site-header__link ${isActive ? 'is-active' : ''}`}
                    onClick={() => scrollToSection(item.id)}
                  >
                    {item.label}
                    {indicator}
                  </button>
                );
              }
              return (
                <NavGroup
                  key={item.id}
                  item={item}
                  active={active}
                  isActive={isActive}
                  indicator={indicator}
                  onSelect={scrollToSection}
                />
              );
            })}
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
