import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import ExamplePage from './routes/ExamplePage.tsx';
import FormPage from "./routes/FormPage.tsx";

function App() {
    const router = createBrowserRouter([
        {
            path: '/',
            errorElement: <div />,
            element: <ExamplePage />,
        },
        {
            path: '/form',
            errorElement: <div />,
            element: <FormPage />,
        },
    ]);

    return <RouterProvider router={router} />;
}

export default App;
