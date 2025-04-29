
import ExamplePage from './ExamplePage.tsx';
import AssignedPage from './AssignedPage.tsx';
import EmployeePage from './EmployeePage.tsx';
import Directory from './Directory.tsx';
import DirectoryInfo from './DirectoryInfo.tsx';
import DirectoryAdmin from './DirectoryAdmin.tsx';
import ServiceRequestPage from './ServiceRequestPage.tsx';
import LangFormPage from './LangFormPage.tsx';
import SecurityFormPage from './SecurityFormPage.tsx';
import SanitationFormPage from './SanitationFormPage.tsx';
import LoginPage from './LoginPage.tsx';
import MapEditor from './MapEditor.tsx';
import ServiceRequestTable from '@/components/ServiceRequestTable.tsx';
import MaintenanceFormPage from '@/routes/MaintenanceFormPage.tsx';
import AboutUs from './AboutUs.tsx';
import ChestnutHill from './ChestnutHill';
import Patriot from './Patriot.tsx';
import Faulkner from './Faulkner';
import {GoogleMapsProvider} from "@/components/GoogleMapsProvider.tsx";

export interface PageRoute {
    path: string;
    Page: React.FC;
    Title: string
}

export const pageRoutes: PageRoute[] = [
    { path: '/',                        Page: ExamplePage, Title: "Home"},
    { path: '/assigned',                Page: AssignedPage, Title: "Assigned" },
    { path: '/employee',                Page: EmployeePage, Title: "Employee" },
    { path: '/directory',               Page: () => (
                                        <GoogleMapsProvider>
                                            <Directory />
                                        </GoogleMapsProvider>
                                                        ),  Title: "Directory"},
    { path: '/directory-info',          Page: DirectoryInfo, Title: "Directory Info" },
    { path: '/directory-admin',         Page: DirectoryAdmin, Title: "Directory Admin" },
    { path: '/login',                   Page: LoginPage, Title: "Login" },
    { path: '/lang-form',               Page: LangFormPage, Title: "Language Interpreter Request Form" },
    { path: '/security-form',           Page: SecurityFormPage, Title: "Security Request Form" },
    { path: '/sanitation-form',         Page: SanitationFormPage, Title: "Sanitation Request Form" },
    { path: '/service-request',         Page: ServiceRequestPage, Title: "Service Requests" },
    { path: '/service-request-table',   Page: ServiceRequestTable, Title: "Service Request Table" },
    { path: '/maintenance-form',        Page: MaintenanceFormPage, Title: "Maintenance Request Form" },
    { path: '/map-editor',              Page: MapEditor, Title: "Map Editor" },
    { path: '/about-us',                Page: AboutUs, Title: "About Us" },
    { path: '/chestnut-hill',           Page: ChestnutHill, Title: "Chestnut Hill Location" },
    { path: '/patriot',                 Page: Patriot, Title: "Patriot Location" },
    { path: '/faulkner',                Page: Faulkner, Title: "Faulkner Location" },
];

