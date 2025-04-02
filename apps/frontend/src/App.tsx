import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import ExamplePage from './routes/ExamplePage.tsx';
import Directory from './routes/Directory.tsx';
import FormPage from "./routes/FormPage.tsx";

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
        }
    ]);

    return <RouterProvider router={router} />;
}
export default App;
