import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { registerServiceWorker } from './utils/pwa';

// Daftar Service Worker PWA (Offline Cache, Background Sync, Periodic Sync, Push & Widgets)
void registerServiceWorker();

createRoot(document.getElementById('root')!).render(<App />);
