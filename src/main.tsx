import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import AdminDashboard from './components/AdminDashboard.tsx';
import { Analytics } from "@vercel/analytics/react";
import './index.css';

const root = document.getElementById('root')!;

if (window.location.pathname === '/admin') {
  createRoot(root).render(
    <StrictMode>
      <AdminDashboard />
      <Analytics />
    </StrictMode>,
  );
} else {
  createRoot(root).render(
    <StrictMode>
      <App />
      <Analytics />
    </StrictMode>,
  );
}

