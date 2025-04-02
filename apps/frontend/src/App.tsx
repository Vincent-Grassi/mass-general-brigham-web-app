import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import ExamplePage from './routes/ExamplePage.tsx';

function App() {
    const router = createBrowserRouter([
        {
            path: '/',
            errorElement: <div />,
            element: <ExamplePage />,
        },
    ]);

        fetch('http://localhost:3001/api/assigned')
            .then((res) => res.json())
            .then((data) => console.log(data))

    return <RouterProvider router={router} />;
}

export default App;
