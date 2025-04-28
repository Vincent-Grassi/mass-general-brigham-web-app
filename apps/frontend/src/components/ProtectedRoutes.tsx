// components/ProtectedRoute.tsx
import { useAuth0 } from '@auth0/auth0-react';
import { useEffect } from 'react';

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
    const { isAuthenticated, loginWithRedirect, isLoading } = useAuth0();

    useEffect((): void => {
        if (!isLoading && !isAuthenticated) {
            loginWithRedirect();
        }
    }, [isLoading, isAuthenticated, loginWithRedirect]);

    if (isLoading) return <div>Loading...</div>;

    return isAuthenticated ? children : null;
};

export default ProtectedRoute;
