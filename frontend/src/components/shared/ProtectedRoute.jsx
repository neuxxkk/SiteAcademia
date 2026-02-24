import { Navigate } from 'react-router-dom';
import useAuthStore from '../../stores/authStore';

export default function ProtectedRoute({ children, requiredRole }) {
    const { isAuthenticated, usuario } = useAuthStore();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (requiredRole && usuario?.role !== requiredRole) {
        return <Navigate to="/" replace />;
    }

    return children;
}
