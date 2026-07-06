import React from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout({ children, role }) {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar role={role} />
            <div className="flex flex-1 pt-[73px]">
                <Sidebar role={role} />
                <main className="flex-1 p-6 md:p-8 lg:p-10 max-w-7xl mx-auto w-full">
                    {children}
                </main>
            </div>
        </div>
    );
}
