import { IonIcon } from '@ionic/react';
import { volumeHighOutline } from 'ionicons/icons';
import { motion } from 'motion/react';
import type { ReactElement } from 'react';

import tvFoto1 from '../../assets/screens/tv-foto-1.jpeg';
import tvFoto2 from '../../assets/screens/tv-foto-2.jpeg';
import { tvPanel } from '../../data/content';

/** Painel de Chamadas — exibe a tela real do painel do sistema dentro de uma TV. */
export default function TvPanel(): ReactElement {
  return (
    <div className="tv">
      <div className="tv__copy">
        <h3 className="tv__title">{tvPanel.title}</h3>
        <p>{tvPanel.text}</p>
        <ul className="tv__features">
          {tvPanel.features.map((f) => (
            <li key={f}>
              <IonIcon icon={volumeHighOutline} />
              {f}
            </li>
          ))}
        </ul>
        <div className="tv__photos">
          <img src={tvFoto1} alt="Painel de Chamadas instalado na recepção da clínica" loading="lazy" />
          <img src={tvFoto2} alt="Painel de Chamadas exibindo chamada em sala de espera" loading="lazy" />
        </div>
      </div>

      <motion.div
        className="tv__device"
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="tv__screen">
          <img src={tvPanel.image} alt="Tela do Painel de Chamadas do SIGA" loading="lazy" />
        </div>
        <span className="tv__stand" aria-hidden="true" />
      </motion.div>
    </div>
  );
}
