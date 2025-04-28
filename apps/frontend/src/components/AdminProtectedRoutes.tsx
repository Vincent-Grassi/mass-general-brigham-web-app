import { useAuth } from './AuthContext.tsx';
import { Navigate } from 'react-router-dom';

const AdminProtectedRoute = ({ children }: { children: React.ReactElement }) => {
    const { isAuthenticated, isAdmin } = useAuth();

    if (!isAuthenticated || !isAdmin) {
        //would like to add a pop-up saying "need to login as admin"

        return <Navigate to="/login" replace />;
    }

    return children;
};

export default AdminProtectedRoute;
