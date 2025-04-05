import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import ExamplePage from './routes/ExamplePage.tsx';
import AssignedPage from './routes/AssignedPage.tsx';
import EmployeePage from './routes/EmployeePage.tsx';
import ServiceReqsPage from './routes/ServiceReqsPage.tsx';
import Directory from './routes/Directory.tsx';
import ServiceRequestPage from './routes/ServiceRequestPage.tsx';
import FormPage from './routes/FormPage.tsx';
import LoginPage from './routes/LoginPage.tsx';
import DirectoryPage from './routes/DirectoryPage.tsx';

function App() {
    const router = createBrowserRouter([
        {
            path: '/',
            errorElement: <div />,
            element: <ExamplePage />,
        },
        {
            path: '/directory',
            errorElement: <div />,
            element: <Directory />,
        },
        {
            path: '/form',
            errorElement: <div />,
            element: <FormPage />,
        },
        {
            path: '/assigned',
            element: <AssignedPage />,
            errorElement: <div>Error: Page not found</div>,
        },
        {
            path: '/employee',
            element: <EmployeePage />,
            errorElement: <div>Error: Page not found</div>,
        },
        {
            path: '/servicereqs',
            element: <ServiceReqsPage />,
            errorElement: <div>Error: Page not found</div>,
        },

        {
            path: '/Login',
            errorElement: <div />,
            element: <LoginPage />,
        },
        {
            path: '/directorytest',
            errorElement: <div />,
            element: <DirectoryPage />,
        },

    ]);

    return <RouterProvider router={router} />;
}

export default App;
