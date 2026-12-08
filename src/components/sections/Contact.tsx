import { useGSAP } from '@gsap/react';
import { IonIcon } from '@ionic/react';
import {
  callOutline,
  locationOutline,
  logoFacebook,
  logoInstagram,
  logoLinkedin,
  logoWhatsapp,
  mailOutline,
  paperPlaneOutline,
} from 'ionicons/icons';
import { useRef, useState } from 'react';
import type { FormEvent, ReactElement, ReactNode } from 'react';

import { contact, isPending } from '../../data/content';
import { gsap, useScroll } from '../../lib/scroll';

const socialIcons: Record<string, string> = {
  instagram: logoInstagram,
  facebook: logoFacebook,
  linkedin: logoLinkedin,
};

const digits = (v: string) => v.replace(/\D/g, '');

/** (11) 99999-9999 */
function maskPhone(v: string): string {
  const d = digits(v).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** +55 11 999999999 */
function formatWhatsapp(v: string): string {
  const d = digits(v);
  return d.length >= 12 ? `+${d.slice(0, 2)} ${d.slice(2, 4)} ${d.slice(4)}` : v;
}

type CardProps = { icon: string; title: string; href?: string; children: ReactNode };

function InfoCard({ icon, title, href, children }: CardProps): ReactElement {
  const body = (
    <>
      <span className="contact-card__icon">
        <IonIcon icon={icon} aria-hidden="true" />
      </span>
      <span className="contact-card__body">
        <strong>{title}</strong>
        <span>{children}</span>
      </span>
    </>
  );
  return href ? (
    <a className="contact-card" href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener">
      {body}
    </a>
  ) : (
    <div className="contact-card">{body}</div>
  );
}

export default function Contact(): ReactElement {
  const root = useRef<HTMLElement>(null);
  const { scroller } = useScroll();
  const [phone, setPhone] = useState('');
  const [notice, setNotice] = useState('');

  const hasWhatsapp = !isPending(contact.whatsapp);
  const hasPhone = !isPending(contact.phone);
  const hasEmail = !isPending(contact.email);

  useGSAP(
    () => {
      if (!scroller) return;
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } });
        tl.from('.contact__intro > *', { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.1, ease: 'expo.out' })
          .from('.contact-card', { autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, '<0.2')
          .from('.contact-form', { y: 40, autoAlpha: 0, duration: 1, ease: 'expo.out' }, '<0.1');
      });
      return () => mm.revert();
    },
    { scope: root, dependencies: [scroller] },
  );

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = `${f.get('nome') ?? ''} ${f.get('sobrenome') ?? ''}`.trim();
    const text = [
      `Nome: ${name}`,
      `E-mail: ${f.get('email') ?? ''}`,
      `Telefone: ${phone}`,
      '',
      String(f.get('mensagem') ?? ''),
    ].join('\n');

    if (hasEmail) {
      const subject = encodeURIComponent(`SIGA - Contato de ${name}`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${encodeURIComponent(text)}`;
    } else if (hasWhatsapp) {
      window.open(`https://wa.me/${digits(contact.whatsapp)}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    } else {
      setNotice('Obrigado! O envio de mensagens será ativado em breve.');
    }
  };

  return (
    <section id="contato" ref={root} className="section section--soft contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <div className="contact__intro">
            <h2 className="contact__title">{contact.title}</h2>
            <p className="contact__text">{contact.text}</p>
          </div>

          <div className="contact__cards">
            <InfoCard
              icon={logoWhatsapp}
              title="WhatsApp"
              href={hasWhatsapp ? `https://wa.me/${digits(contact.whatsapp)}` : undefined}
            >
              {formatWhatsapp(contact.whatsapp)}
            </InfoCard>
            <InfoCard
              icon={callOutline}
              title="Telefone Fixo"
              href={hasPhone ? `tel:${digits(contact.phone)}` : undefined}
            >
              {contact.phone}
            </InfoCard>
            <InfoCard icon={mailOutline} title="E-mail" href={hasEmail ? `mailto:${contact.email}` : undefined}>
              {contact.email}
            </InfoCard>
            <InfoCard
              icon={locationOutline}
              title="Localização"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address.slice(1).join(', '))}`}
            >
              {contact.address.map((line, i) => (
                <span key={i} className="contact-card__line">
                  {line}
                </span>
              ))}
            </InfoCard>
          </div>

          <div className="contact__social">
            <h3>Siga-nos</h3>
            <div className="contact__social-list">
              {contact.social.map((s) =>
                s.url ? (
                  <a key={s.network} href={s.url} target="_blank" rel="noopener" aria-label={s.label}>
                    <IonIcon icon={socialIcons[s.network]} />
                  </a>
                ) : (
                  <span key={s.network} aria-label={`${s.label} (em breve)`} title={`${s.label} · em breve`}>
                    <IonIcon icon={socialIcons[s.network]} />
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <h3 className="contact-form__title">Envie uma mensagem</h3>

          <div className="contact-form__row">
            <label>
              <span>
                Nome <em>*</em>
              </span>
              <input name="nome" required placeholder="Seu nome" autoComplete="given-name" />
            </label>
            <label>
              <span>Sobrenome</span>
              <input name="sobrenome" placeholder="Seu sobrenome" autoComplete="family-name" />
            </label>
          </div>

          <label>
            <span>
              E-mail <em>*</em>
            </span>
            <input name="email" type="email" required placeholder="seu@email.com" autoComplete="email" />
          </label>

          <label>
            <span>
              Telefone <em>*</em>
            </span>
            <input
              name="telefone"
              type="tel"
              required
              minLength={14}
              placeholder="(11) 99999-9999"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(maskPhone(e.target.value))}
            />
          </label>

          <label>
            <span>
              Mensagem <em>*</em>
            </span>
            <textarea name="mensagem" required rows={5} placeholder="Como podemos ajudar você?" />
          </label>

          <button type="submit" className="contact-form__submit">
            Enviar mensagem
            <IonIcon icon={paperPlaneOutline} aria-hidden="true" />
          </button>

          {notice && (
            <p className="contact-form__notice" role="status">
              {notice}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
