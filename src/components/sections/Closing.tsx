import type { ReactElement } from 'react';

import logoWhite from '../../assets/brand/logo-white.png';
import { flatNav } from '../../data/content';
import { useScroll } from '../../lib/scroll';

export default function Closing(): ReactElement {
  const { scrollToSection } = useScroll();

  return (
    <footer className="closing">
      <div className="container closing__inner">
        <img
          className="closing__logo"
          src={logoWhite}
          alt="SIGA Gestão Integrada"
          width={240}
          height={80}
          loading="lazy"
        />

        <nav className="closing__nav" aria-label="Rodapé">
          {[...flatNav, { id: 'contato', label: 'Contato' }].map((n) => (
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
