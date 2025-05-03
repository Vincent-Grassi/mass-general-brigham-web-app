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
import { AlgoContext, SpeechTextContext } from '@/components/contexts/context.ts';
import NotificationComponent from '@/components/NotificationComponent.tsx';
import WebsiteInstructions from '@/components/WebsiteInstructions';
import { Button } from '@/components/ui/button.tsx';
import { Lightbulb } from 'lucide-react';
import { useAuth, AuthProvider } from '@/components/AuthContext.tsx';
import { SocketProvider } from '@/components/SocketContext.tsx';

function App() {
    const navigate = useNavigate();
    const [algo, setAlgo] = useState<string>('Dijkstra');
    const [dialogOpen, setDialogOpen] = useState(false);
    const [text, setText] = useState<string>('');

    return (
        <AlgoContext.Provider value={{ algo, setAlgo }}>
            <SpeechTextContext.Provider value={{ text, setText }}>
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
                    <AuthProvider>
                        <SocketProvider>
                            <div className="flex flex-col min-h-screen">
                                <WebsiteInstructions
                                    open={dialogOpen}
                                    onOpenChange={setDialogOpen}
                                />
                                <NotificationComponent />
                                <NavBar />
                                <main className="flex-grow">
                                    <Outlet />
                                </main>
                                <Button
                                    onClick={() => setDialogOpen(true)}
                                    className="fixed bottom-4 right-4"
                                >
                                    <Lightbulb />
                                    Show Tips
                                </Button>
                            </div>
                            <PageFooter />
                        </SocketProvider>
                    </AuthProvider>
                </Auth0Provider>
            </SpeechTextContext.Provider>
        </AlgoContext.Provider>
    );
}

export default App;
