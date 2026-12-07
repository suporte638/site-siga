import { IonApp, IonRouterOutlet, setupIonicReact } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
import { MotionConfig } from 'motion/react';
import { Navigate, Route } from 'react-router-dom';

import SiteMenu from './components/SiteMenu';
import ScrollProvider from './lib/ScrollProvider';
import Home from './pages/Home';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils */
import '@ionic/react/css/display.css';

/* Fontes (empacotadas no app — funcionam offline no celular) */
import '@fontsource-variable/outfit';
import '@fontsource-variable/inter';

/* Tema e estilos do site */
import './theme/variables.css';
import './theme/global.css';

setupIonicReact({ mode: 'md' });

const App: React.FC = () => (
  <IonApp>
    <MotionConfig reducedMotion="user">
      <ScrollProvider>
        <IonReactRouter>
          <SiteMenu />
          <IonRouterOutlet id="main">
            <Route path="/" element={<Home />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </IonRouterOutlet>
        </IonReactRouter>
      </ScrollProvider>
    </MotionConfig>
  </IonApp>
);

export default App;
