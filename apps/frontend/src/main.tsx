import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import './styles.css';
import { Toaster } from 'sonner';

// Entry point where root component is rendered into the DOM
ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <Toaster richColors position="top-right" visibleToasts={20} />
        <App />
    </React.StrictMode>
);
