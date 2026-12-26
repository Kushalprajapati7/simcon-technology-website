import React from 'react';
import ReactDOM from 'react-dom/client';
import App, { preloadRoute } from './App';
import './index.css';

const container = document.getElementById('root') as HTMLElement;
const appElement = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

preloadRoute(window.location.pathname).finally(() => {
  if (container.hasChildNodes()) {
    ReactDOM.hydrateRoot(container, appElement);
  } else {
    ReactDOM.createRoot(container).render(appElement);
  }
});
