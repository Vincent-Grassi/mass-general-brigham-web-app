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
import { Outlet } from 'react-router-dom';
import NavBar from './components/NavBarComponent.tsx';

function App() {
    return (
        <>
            <NavBar />
            <Outlet />
        </>
    );
}

export default App;


