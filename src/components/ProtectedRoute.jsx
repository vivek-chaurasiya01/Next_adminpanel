import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    const token = localStorage.getItem('token');
    
    // If token exists, render the dashboard routes
    // If no token exists, redirect to the login page
    return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
