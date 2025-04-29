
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
}

export const pageRoutes: PageRoute[] = [
    { path: '/',                        Page: ExamplePage },
    { path: '/assigned',                Page: AssignedPage },
    { path: '/employee',                Page: EmployeePage },
    { path: '/directory',               Page: () => (
                                        <GoogleMapsProvider>
                                            <Directory />
                                        </GoogleMapsProvider>
                                                        ), },
    { path: '/directory-info',          Page: DirectoryInfo },
    { path: '/directory-admin',         Page: DirectoryAdmin },
    { path: '/login',                   Page: LoginPage },
    { path: '/lang-form',               Page: LangFormPage },
    { path: '/security-form',           Page: SecurityFormPage },
    { path: '/sanitation-form',         Page: SanitationFormPage },
    { path: '/service-request',         Page: ServiceRequestPage },
    { path: '/service-request-table',   Page: ServiceRequestTable },
    { path: '/maintenance-form',        Page: MaintenanceFormPage },
    { path: '/map-editor',              Page: MapEditor },
    { path: '/about-us',                Page: AboutUs },
    { path: '/chestnut-hill',           Page: ChestnutHill },
    { path: '/patriot',                 Page: Patriot },
    { path: '/faulkner',                Page: Faulkner },
];

