import { useGSAP } from '@gsap/react';
import type { IonContent } from '@ionic/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { createContext, useContext, useEffect, useRef } from 'react';
import type { ComponentRef, RefObject } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export type IonContentEl = ComponentRef<typeof IonContent>;

export type ScrollCtx = {
  /** Elemento real de rolagem dentro do IonContent (shadow DOM). */
  scroller: HTMLElement | null;
  scrollToSection: (id: string) => void;
  /** Ref de callback para o <IonContent> principal. */
  registerContent: (el: IonContentEl | null) => void;
};

export const ScrollContext = createContext<ScrollCtx>({
  scroller: null,
  scrollToSection: () => undefined,
  registerContent: () => undefined,
});

export const useScroll = (): ScrollCtx => useContext(ScrollContext);

export const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Executa `cb(el)` uma única vez quando o elemento entra na tela (usado pelas animações anime.js).
 * `cb` pode devolver uma função de limpeza.
 */
export function useInViewOnce<T extends Element>(
  cb: (el: T) => void | (() => void),
  threshold = 0.3,
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const cbRef = useRef(cb);
  useEffect(() => {
    cbRef.current = cb;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let cleanup: void | (() => void);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          cleanup = cbRef.current(el);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (typeof cleanup === 'function') cleanup();
    };
  }, [threshold]);

  return ref;
}

export { gsap, ScrollTrigger, SplitText };
