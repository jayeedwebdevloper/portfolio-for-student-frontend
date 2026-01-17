import React from 'react';
import { Outlet } from 'react-router-dom';
import DashboardHeader from '../../components/DashboardHeader/DashboardHeader';

const Dashboard = () => {
    return (
        <>
            <DashboardHeader></DashboardHeader>
            <Outlet></Outlet>
        </>
    );
};

export default Dashboard;