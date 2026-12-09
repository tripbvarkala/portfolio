import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/global.css';
import App from './App';

const rootEl = document.getElementById('root');
const normPath =
  window.location.pathname === '/'
    ? '/'
    : `${window.location.pathname.replace(/\/+$/, '')}/`;

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

if (rootEl.hasChildNodes() && rootEl.dataset.route === normPath) {
  hydrateRoot(rootEl, app);
} else {
  createRoot(rootEl).render(app);
}
