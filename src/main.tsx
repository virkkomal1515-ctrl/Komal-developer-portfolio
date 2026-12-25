import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import './index.css';
import './styles/sections.css';
import App from './App.tsx';
import ErrorBoundary from './components/ErrorBoundary';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary
      fallback={() => (
        <main className="fatal" role="alert">
          <h1>Komal Preet Kaur — Software Engineer</h1>
          <p>Something went wrong loading this page. Please reload, or reach me directly:</p>
          <p>
            <a href="mailto:virk.komal1515@gmail.com">virk.komal1515@gmail.com</a> · <a href="/Komalpreet-Kaur-Resume.pdf">Résumé (PDF)</a>
          </p>
          <button type="button" className="btn" onClick={() => window.location.reload()}>
            Reload
          </button>
        </main>
      )}
    >
      <App />
    </ErrorBoundary>
  </StrictMode>,
);

// Progressive Web App: cache the shell so the portfolio works offline.
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      /* non-critical */
    });
  });
}
