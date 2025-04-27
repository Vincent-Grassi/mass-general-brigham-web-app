import { useAuth } from './AuthContext.tsx';
import { Navigate } from 'react-router-dom';

const AdminProtectedRoute = ({ children }: { children: React.ReactElement }) => {
    const { isAuthenticated, admin } = useAuth();

    if (!isAuthenticated || !admin) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default AdminProtectedRoute;
