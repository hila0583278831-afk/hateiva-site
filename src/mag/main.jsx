import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/heebo/400.css';
import '@fontsource/heebo/500.css';
import '@fontsource/heebo/700.css';
import '../styles/fonts.css';
import './mag.css';
import Mag from './Mag.jsx';

createRoot(document.getElementById('root')).render(<StrictMode><Mag /></StrictMode>);
