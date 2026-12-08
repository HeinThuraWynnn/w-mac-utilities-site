import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './site.css';

const path = window.location.pathname.replace(/(?:\/index\.html|\/)?$/, '/');
const root = document.getElementById('root')!;
const app = <App path={path} />;

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
