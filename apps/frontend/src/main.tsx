import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';

import App from './App.tsx';
import './styles.css';
import { Toaster } from 'sonner';
import {pageRoutes} from "@/routes/PageRoutes.tsx";


const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: pageRoutes.map(r => ({
            path: r.path.replace(/^\//, ''),  // strip leading slash
            element: <r.Page/>
        }))
    },
]);

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <Toaster richColors position="top-right" visibleToasts={20} />
        <RouterProvider router={router} />
    </React.StrictMode>
);
