// components/ProtectedRoute.tsx
import { useAuth } from './AuthContext.tsx';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
    // Boolean value whether token is valid or not
    const { isAuthenticated } = useAuth();

    // If not valid navigate to login again
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

export default ProtectedRoute;
