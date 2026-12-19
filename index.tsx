
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AppProvider } from './context/AppContext';
import './index.css';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';

// Attach pdf/canvas libs to window so all components can access them globally
(window as any).html2canvas = html2canvas;
(window as any).jspdf = { jsPDF };

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </React.StrictMode>
);
