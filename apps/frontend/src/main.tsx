import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';

import App from './App.tsx';
import './styles.css';
import { Toaster } from 'sonner';

import ExamplePage from './routes/ExamplePage.tsx';
import AssignedPage from './routes/AssignedPage.tsx';
import EmployeePage from './routes/EmployeePage.tsx';
import Directory from './routes/Directory.tsx';
import DirectoryInfo from './routes/DirectoryInfo.tsx';
import DirectoryAdmin from './routes/DirectoryAdmin.tsx';
import ServiceRequestPage from './routes/ServiceRequestPage.tsx';
import LangFormPage from './routes/LangFormPage.tsx';
import SecurityFormPage from './routes/SecurityFormPage.tsx';
import SanitationFormPage from './routes/SanitationFormPage.tsx';
import EquipmentFormPage from './routes/EquipmentFormPage.tsx';
import LoginPage from './routes/LoginPage.tsx';
import MapEditor from './routes/MapEditor.tsx';
import ServiceRequestTable from '@/components/ServiceRequestTable.tsx';
import { GoogleMapsProvider } from './components/GoogleMapsProvider.tsx';
import MaintenanceFormPage from '@/routes/MaintenanceFormPage.tsx';
import ProtectedRoute from '@/components/ProtectedRoutes.tsx';
import AboutUs from './routes/AboutUs.tsx';
import ChestnutHill from './routes/ChestnutHill';
import Patriot from './routes/Patriot.tsx';
import Faulkner from './routes/Faulkner';
import TransportFormPage from '@/routes/TransportFormPage.tsx';
import AudioVisualFormPage from '@/routes/AudioVisualFormPage.tsx';
import StatisticsPage from "@/routes/StatisticsPage.tsx";


const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            { path: '', element: <ExamplePage /> },
            {
                path: 'directory',
                element: (
                    <GoogleMapsProvider>
                        <Directory />
                    </GoogleMapsProvider>
                ),
            },
            { path: 'directory-info', element: <DirectoryInfo /> },
            { path: 'directory-admin', element: <DirectoryAdmin /> },
            { path: 'login', element: <LoginPage /> },
            { path: 'lang-form', element: <LangFormPage /> },
            { path: 'security-form', element: <SecurityFormPage /> },
            { path: 'sanitation-form', element: <SanitationFormPage /> },
            { path: 'equipment-form', element: <EquipmentFormPage /> },
            { path: 'transport-form', element: <TransportFormPage /> },
            { path: 'audio-visual-form', element: <AudioVisualFormPage /> },
            { path: 'assigned', element: <AssignedPage /> },
            { path: 'employee', element: <EmployeePage /> },
            { path: 'service-request', element: <ServiceRequestPage /> },
            { path: 'login', element: <LoginPage /> },
            { path: 'service-request-table', element: <ServiceRequestTable /> },
            { path: 'maintenance-form', element: <MaintenanceFormPage /> },
            { path: 'map-editor', element: <MapEditor /> },
            { path: 'about-us', element: <AboutUs /> },
            { path: 'chestnut-hill', element: <ChestnutHill /> },
            { path: 'patriot', element: <Patriot /> },
            { path: 'faulkner', element: <Faulkner /> },
            { path: 'statistics', element: <StatisticsPage /> },
        ],
    },
]);

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
    <React.StrictMode>
        <Toaster richColors position="top-right" visibleToasts={20} />
        <RouterProvider router={router} />
    </React.StrictMode>
);
