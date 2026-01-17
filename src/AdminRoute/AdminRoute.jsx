import React, { useContext } from 'react';
import { AuthContext } from '../context/UserContext';
import { Navigate } from 'react-router-dom';

const AdminRoute = ({ children }) => {

    const { user } = useContext(AuthContext);

    if (user) {
        return children;
    }

    return <Navigate to="/login" replace />;
};

export default AdminRoute;