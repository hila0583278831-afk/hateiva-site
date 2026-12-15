import './flag.js';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/heebo/400.css';
import '@fontsource/heebo/500.css';
import '@fontsource/heebo/700.css';
import '@fontsource/heebo/900.css';
import '../styles/fonts.css';
import '../styles/design.css';
import '../styles/site.css';
import '../styles/responsive.css';
import './v3.css';
import App from '../App.jsx';
import { PlayerProvider } from '../lib/player.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PlayerProvider><App /></PlayerProvider>
  </StrictMode>,
);
