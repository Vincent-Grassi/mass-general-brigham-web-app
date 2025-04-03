import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import ServiceRequestPage from './routes/ServiceRequestPage.tsx';
import FormPage from "./routes/FormPage.tsx";
import LoginPage from './routes/LoginPage.tsx';

function App() {
    const router = createBrowserRouter([
        {
            path: '/',
            errorElement: <div />,
            element: <ServiceRequestPage />,
        },
        {
            path: '/form',
            errorElement: <div />,
            element: <FormPage />,
        },

        {
            path: '/Login',
            errorElement: <div />,
            element: <LoginPage />,
        }
    ]);

    return <RouterProvider router={router} />;
}

export default App;