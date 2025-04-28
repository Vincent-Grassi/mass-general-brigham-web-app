import React, { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
// import ExamplePage from './routes/ExamplePage.tsx';
// import AssignedPage from './routes/AssignedPage.tsx';
// import EmployeePage from './routes/EmployeePage.tsx';
// //import ServiceReqsPage from './routes/ServiceReqsPage.tsx';
// import Directory from './routes/Directory.tsx';
// import ServiceRequestPage from './routes/ServiceRequestPage.tsx';
// import LangFormPage from './routes/LangFormPage.tsx';
// import LoginPage from './routes/LoginPage.tsx';
// //import DirectoryPage from './routes/DirectoryPage.tsx';
import NavBar from './components/NavBarComponent.tsx';
import PageFooter from '@/components/PageFooter.tsx';
import { Auth0Provider } from '@auth0/auth0-react';
import { AlgoContext } from '@/components/contexts/context.ts';
import NotificationComponent from '@/components/NotificationComponent.tsx';
import WebsiteInstructions from '@/components/WebsiteInstructions';

function App() {
    const navigate = useNavigate();
    const [algo, setAlgo] = useState<string>('Dijkstra');

    return (
        <AlgoContext.Provider value={{ algo, setAlgo }}>
            <Auth0Provider
                useRefreshTokens
                cacheLocation="localstorage"
                domain="dev-v7f72xspedgptxsi.us.auth0.com"
                clientId="QpZtSivVQS6lwjkJ46UGgaAe1p7pXNPN"
                onRedirectCallback={(appState) => {
                    navigate(appState?.returnTo || window.location.pathname);
                }}
                authorizationParams={{
                    redirectUri: window.location.origin,
                    audience: '/api',
                    scope: 'openid profile email offline_access',
                }}
            >
                <div className="flex flex-col min-h-screen">
                    <WebsiteInstructions />
                    <NotificationComponent />
                    <NavBar />
                    <main className="flex-grow min-h-[700px]">
                        <Outlet />
                    </main>
                    <PageFooter />
                </div>
            </Auth0Provider>
        </AlgoContext.Provider>
    );
}

export default App;
