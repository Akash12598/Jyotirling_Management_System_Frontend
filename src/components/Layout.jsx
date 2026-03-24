import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
    const user = localStorage.getItem('user');
    const admin = localStorage.getItem('admin');
    const isLoggedIn = user || admin;

    return (
        <div>
            <Navbar />
            <div className="content">
                <Outlet />
            </div>
        </div>
    );
}; 

export default Layout;

