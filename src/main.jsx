import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';

import App from './App';
import { ThemeProvider } from './theme';
import 'font-awesome/css/font-awesome.min.css';
import './design-system/foundations.scss';
import './index.scss';
import './components/Loader/Loader.scss';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider>
      <HashRouter>
        <App />
      </HashRouter>
    </ThemeProvider>
  </StrictMode>
);
