import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import ExamplePage from './routes/ExamplePage.tsx';
import AssignedPage from "./routes/AssignedPage.tsx";

function App() {
    const router = createBrowserRouter([
        {
            path: '/',
            errorElement: <div />,
            element: <ExamplePage />,
        },
        {
            path: '/api/assigned',
            errorElement: <div />,
            element: <AssignedPage />,
        },
    ]);

    return <RouterProvider router={router} />;
}

export default App;
