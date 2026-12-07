import { useCallback, useEffect, useState } from 'react';
import type { ReactElement, ReactNode } from 'react';

import { prefersReducedMotion, ScrollContext, ScrollTrigger } from './scroll';
import type { IonContentEl } from './scroll';

/**
 * Liga o GSAP ScrollTrigger ao scroller do IonContent.
 * No Ionic a página não rola a `window`, e sim um elemento interno do <ion-content>.
 */
export default function ScrollProvider({ children }: { children: ReactNode }): ReactElement {
  const [content, setContent] = useState<IonContentEl | null>(null);
  const [scroller, setScroller] = useState<HTMLElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!content) return;
    content.getScrollElement().then((el) => {
      if (cancelled) return;
      ScrollTrigger.defaults({ scroller: el });
      setScroller(el);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => {
      cancelled = true;
    };
  }, [content]);

  // Recalcula posições quando o conteúdo muda de altura (imagens carregando, abas, rotação do celular).
  useEffect(() => {
    if (!scroller) return;
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    ro.observe(scroller.firstElementChild ?? scroller);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [scroller]);

  const scrollToSection = useCallback(
    (id: string) => {
      const target = document.getElementById(id);
      if (!target || !content || !scroller) return;
      const header = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--siga-header-h')) || 0;
      const y = target.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
      content.scrollToPoint(0, Math.max(0, y - (id === 'topo' ? 0 : header) + 1), prefersReducedMotion() ? 0 : 700);
    },
    [content, scroller],
  );

  return (
    <ScrollContext.Provider value={{ scroller, scrollToSection, registerContent: setContent }}>
      {children}
    </ScrollContext.Provider>
  );
}
