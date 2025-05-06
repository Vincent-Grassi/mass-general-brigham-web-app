import React from 'react';
import ExamplePage from './ExamplePage';
import EmployeePage from './EmployeePage';
import Directory from './Directory';
import DirectoryInfo from './DirectoryInfo';
import DirectoryAdmin from './DirectoryAdmin';
import ServiceRequestPage from './ServiceRequestPage';
import LoginPage from './LoginPage';
import MapEditor from './MapEditor';
import ServiceRequestTable from '@/components/formPackage/ServiceRequestTable.tsx';
import AboutUs from './AboutUs';
import ChestnutHill from './ChestnutHill';
import Patriot from './Patriot';
import Faulkner from './Faulkner';
import MainCampus from './MainCampus';
import Credits from './Credits';
import { GoogleMapsProvider } from '@/components/GoogleMapsProvider';
import StatisticsPage from '@/routes/StatisticsPage.tsx';
import CreateFormPage from '@/routes/CreateFormPage.tsx';
import FormRouteWrapper from '@/components/formPackage/FormWrapper.tsx';
import RoomManager from '@/routes/RoomManager.tsx';
import ChatRoom from '@/routes/ChatRoom.tsx';
import ChatRoomHome from '@/routes/ChatRoomHome.tsx';
import CreateFormPage from "@/routes/CreateFormPage.tsx";

export interface PageRoute {
    path: string;
    Page: React.FC;
    Title: string;
    tags: string[]; // keywords for search
}

export const pageRoutes: PageRoute[] = [
    {
        path: '/',
        Page: ExamplePage,
        Title: 'Home',
        tags: [
            'welcome',
            'carousel',
            'locations',
            'learn',
            'home page',
            'homepage',
            "welcome to brigham and women's hospital",
            'seek help from our staff',
            "find your way to brigham and women's hospital",
            'learn more about our locations',
        ],
    },
    {
        path: '/employee',
        Page: EmployeePage,
        Title: 'Employee',
        tags: ['employee', 'staff', 'directory', 'lookup', 'people'],
    },
    {
        path: '/directory',
        Page: () => (
            <GoogleMapsProvider>
                <Directory />
            </GoogleMapsProvider>
        ),
        Title: 'Directory',
        tags: [
            'map',
            'location',
            'directions',
            'satellite',
            'navigate',
            'departments',
            'routing',
            'search',
            'navigation',
            'view',
            'google maps',
            'walking',
            'bike',
            'biking',
            'drive',
            'driving',
            'train',
        ],
    },
    {
        path: '/directory-info',
        Page: DirectoryInfo,
        Title: 'Directory Info',
        tags: [
            'directory',
            'info',
            'details',
            'lookup',
            'about building',
            'information',
            'departments',
            'chestnut hill',
            'faulkner',
            'patriot place',
        ],
    },
    {
        path: '/directory-admin',
        Page: DirectoryAdmin,
        Title: 'Directory Admin',
        tags: [
            'admin',
            'directory',
            'manage',
            'settings',
            'edit',
            ' algorithms',
            'bfs algorithm',
            'dfs algorithm',
            'dijkstra algorithm',
            'import directory',
            'export directory',
            'upload directory',
            'download directory',
            'select algorithm',
        ],
    },
    {
        path: '/login',
        Page: LoginPage,
        Title: 'Login',
        tags: [
            'login',
            'signin',
            'email address',
            'password',
            'sign up',
            "don't have an account?",
            'continue with google',
            'authentication',
            'access',
            'credentials',
            'authorize',
            'sign in',
            'my account',
            'sign in with google',
            'welcome',
        ],
    },
    {
        path: '/service-request',
        Page: ServiceRequestPage,
        Title: 'Service Requests',
        tags: [
            'service',
            'requests',
            'submit',
            'help',
            'support',
            'forms',
            'service request page',
            'service requests',
            'service requests page',
            'service request page',
        ],
    },
    {
        path: '/service-request-table',
        Page: ServiceRequestTable,
        Title: 'Service Request Table',
        tags: [
            'table',
            'overview',
            'entries',
            'logs',
            'requests',
            'status',
            'entries',
            'editing',
            'delete',
            'deleting',
            'service request log',
            'request type',
            'priority',
            'employee',
            'location',
            'request time',
            'status',
            'results',
            'create request',
        ],
    },
    {
        path: '/map-editor',
        Page: MapEditor,
        Title: 'Map Editor',
        tags: ['map', 'editor', 'overlay', 'floor plan', 'editor', 'noding', 'nodes', 'editing'],
    },
    {
        path: '/about-us',
        Page: AboutUs,
        Title: 'About Us',
        tags: [
            'about',
            'company',
            'mission',
            'history',
            'team',
            'meet the team',
            'computer science',
            'software engineering',
            'cs3733',
            'learn more',
        ],
    },
    {
        path: '/chestnut-hill',
        Page: ChestnutHill,
        Title: 'Chestnut Hill Location',
        tags: ['chestnut', 'hill', 'campus', 'location', 'site', 'plan a visit'],
    },
    {
        path: '/patriot',
        Page: Patriot,
        Title: 'Patriot Location',
        tags: ['patriot', 'campus', 'location', 'site', 'building', 'plan a visit'],
    },
    {
        path: '/faulkner',
        Page: Faulkner,
        Title: 'Faulkner Location',
        tags: ['faulkner', 'campus', 'location', 'site', 'building', 'plan a visit'],
    },
    {
        path: '/main-campus',
        Page: MainCampus,
        Title: 'Main Campus Location',
        tags: ['main', 'campus', 'location', 'site', 'building', 'plan a visit'],
    },
    {
        path: '/forms/:formType',
        Page: FormRouteWrapper,
        Title: 'Forms',
        tags: ['form', 'service requests', 'requests', 'create', 'new', 'new forms'],
    },
    {
        path: '/ui-created-form',
        Page: CreateFormPage,
        Title: 'Create Form Page',
        tags: [
            'audio visual requests',
            'interpreters',
            'blind',
            'deaf',
            'asl',
            'sign language',
            'assistance',
            'services',
            'request form',
            'employee request',
            'submit',
            'submission',
        ],
    },
    {
        path: '/credits',
        Page: Credits, //change
        Title: 'Credits',
        tags: ['credits', 'thank you', 'pern', 'stack', 'learn more'],
    },
    {
        path: '/statistics',
        Page: StatisticsPage, //change
        Title: 'Statistics',
        tags: [
            'records',
            'stats',
            'statistics',
            'graphs',
            'pie charts',
            'bar charts',
            'data analysis',
        ],
    },
    {
        path: '/room-manager',
        Page: RoomManager, //change
        Title: 'Chat Rooms',
        tags: [],
    },
    {
        path: '/chat-room/:conversationId',
        Page: ChatRoom,
        Title: 'Chat Room',
        tags: [],
    },
    {
        path: '/chat-room',
        Page: ChatRoomHome,
        Title: 'Chat Room Home',
        tags: [],
    },
    {
        path: '/create-service-request',
        Page: CreateFormPage, //change
        Title: 'Create Service Request',
        tags: ['admin', 'builder', 'forms', 'service request', 'add', 'create', 'requests'],
    },
];
