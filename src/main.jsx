import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { loadRuntimeApiConfig } from './config/api'

const rootElement = document.getElementById('root');

loadRuntimeApiConfig()
  .then(() => {
    createRoot(rootElement).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  })
  .catch((err) => {
    console.error('Application startup halted due to unsafe configuration:', err);
    createRoot(rootElement).render(
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#0f172a',
        color: '#f8fafc',
        fontFamily: 'system-ui, sans-serif',
        padding: '24px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '480px' }}>
          <h1 style={{ fontSize: '20px', marginBottom: '12px', color: '#f97316' }}>
            Service Configuration Error
          </h1>
          <p style={{ fontSize: '14px', color: '#cbd5e1', lineHeight: 1.6 }}>
            This application cannot start because the configured API endpoint is invalid or retired.
            Please refresh the page or contact support.
          </p>
        </div>
      </div>
    );
  });
