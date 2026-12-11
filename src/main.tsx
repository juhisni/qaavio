import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { languageForPath } from './site';
import './styles.css';
const root = document.getElementById('root')!;
const language = languageForPath(window.location.pathname);
// Reuse the build year so a New Year visit never causes a hydration mismatch.
const year = Number(root.dataset.year) || new Date().getFullYear();
const app = <StrictMode><App language={language} year={year} /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
