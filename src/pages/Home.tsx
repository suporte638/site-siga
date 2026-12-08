import type { IonContentCustomEvent, ScrollDetail } from '@ionic/core';
import { IonContent, IonPage } from '@ionic/react';
import { useEffect, useRef, useState } from 'react';
import type { ReactElement } from 'react';

import SiteHeader from '../components/SiteHeader';
import WhatsAppFab from '../components/WhatsAppFab';
import Hero from '../components/hero/Hero';
import AsoModule from '../components/sections/AsoModule';
import Closing from '../components/sections/Closing';
import Contact from '../components/sections/Contact';
import Invite from '../components/sections/Invite';
import QueueModule from '../components/sections/QueueModule';
import Results from '../components/sections/Results';
import Solution from '../components/sections/Solution';
import { nav } from '../data/content';
import { useScroll } from '../lib/scroll';

export default function Home(): ReactElement {
  const { registerContent, scroller } = useScroll();
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState('');
  const solidRef = useRef(false);

  const onScroll = (e: IonContentCustomEvent<ScrollDetail>) => {
    const next = e.detail.scrollTop > 40;
    if (next !== solidRef.current) {
      solidRef.current = next;
      setSolid(next);
    }
  };

  // Destaca no menu a seção visível
  useEffect(() => {
    if (!scroller) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { root: scroller, rootMargin: '-45% 0px -50% 0px' },
    );
    ['topo', ...nav.map((n) => n.id), 'contato'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [scroller]);

  return (
    <IonPage>
      <SiteHeader solid={solid} active={active} />
      <IonContent ref={registerContent} fullscreen scrollEvents onIonScroll={onScroll} className="site-content">
        <main>
          <Hero />
          <Solution />
          <QueueModule />
          <Results />
          <AsoModule />
          <Invite />
          <Contact />
        </main>
        <Closing />
      </IonContent>
      <WhatsAppFab />
    </IonPage>
  );
}
