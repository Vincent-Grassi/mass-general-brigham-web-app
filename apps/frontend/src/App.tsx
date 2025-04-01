import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import ExamplePage from './routes/ExamplePage.tsx';
import LoginPage from './routes/LoginPage.tsx';

function App() {
    const router = createBrowserRouter([
        {
            path: '/',
            errorElement: <div />,
            element: <ExamplePage />,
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
