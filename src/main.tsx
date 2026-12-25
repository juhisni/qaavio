import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { languageForPath } from './site';
import { pageForPath } from './routes';
import './styles.css';
const root = document.getElementById('root')!;
const language = languageForPath(window.location.pathname);
// Reuse the build year so a New Year visit never causes a hydration mismatch.
const year = Number(root.dataset.year) || new Date().getFullYear();
const app = <StrictMode><App language={language} year={year} page={pageForPath(window.location.pathname)} /></StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
