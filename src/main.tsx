import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import App from './App';
import './styles.css';

const siteKey = import.meta.env.VITE_TENSORPASS_SITE_KEY?.trim() || undefined;
const client = new AiConnect({ siteKey });

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AiConnectProvider client={client} locale="en">
      <App siteKeyConfigured={Boolean(siteKey)} />
    </AiConnectProvider>
  </StrictMode>,
);
