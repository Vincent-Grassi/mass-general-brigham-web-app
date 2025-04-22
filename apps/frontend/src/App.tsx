import React from 'react';
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import ExamplePage from './routes/ExamplePage.tsx';
import AssignedPage from './routes/AssignedPage.tsx';
import EmployeePage from './routes/EmployeePage.tsx';
import Directory from './routes/Directory.tsx';
import ServiceRequestPage from './routes/ServiceRequestPage.tsx';
import LangFormPage from './routes/LangFormPage.tsx';
import LoginPage from './routes/LoginPage.tsx';
import NavBar from './components/NavBarComponent.tsx';
import PageFooter from "@/components/PageFooter.tsx";

function App() {
    return (
        <>
            <NavBar />
            <Outlet />
            <PageFooter />
        </>
    );
}

export default App;
