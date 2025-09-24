import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../../componets/Navbar';
import Footer from '../../componets/Footer';

const MainLayout = () => {
    return (
        <>
            <Navbar></Navbar>
            <div className='min-h-[calc(100vh-308px)]'>
                <div className='max-w-screen-2xl mx-auto p-8 md:px-12 lg:px-16 xl:px-24'>
                    <Outlet></Outlet>
                </div>
            </div>
            <Footer></Footer>
        </>
    );
};

export default MainLayout;