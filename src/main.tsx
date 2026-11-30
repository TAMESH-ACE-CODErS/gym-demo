import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { TrialPassProvider } from './context/TrialPassContext';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TrialPassProvider>
      <App />
    </TrialPassProvider>
  </StrictMode>,
);
