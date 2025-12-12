import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const MainLayout = () => {
    return (
        <div className="layout">
            <Navbar />
            <main style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden' }}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
