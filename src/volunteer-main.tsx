import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import VolunteerPage from './VolunteerPage.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <VolunteerPage />
  </StrictMode>
);
