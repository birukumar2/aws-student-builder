import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import LearningPage from './LearningPage.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LearningPage />
  </StrictMode>
);
