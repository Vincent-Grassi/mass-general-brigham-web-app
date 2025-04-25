// components/ProtectedRoute.tsx
import { useAuth0 } from '@auth0/auth0-react';
import { useEffect } from 'react';
import { useAuth } from './AuthContext.tsx'
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
    // const { isAuthenticated, loginWithRedirect, isLoading } = useAuth0();
    //
    //
    // useEffect(() => {
    //     if (!isLoading && !isAuthenticated) {
    //         loginWithRedirect();
    //     }
    // }, [isLoading, isAuthenticated, loginWithRedirect]);
    //
    // if (isLoading) return <div>Loading...</div>;
    //
    // return isAuthenticated ? children : null;

    const { isAuthenticated }= useAuth();

    if(!isAuthenticated) {
        return <Navigate to='/login' replace/>;
    }
    return children;
};

export default ProtectedRoute;
