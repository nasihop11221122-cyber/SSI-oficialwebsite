import React, { useState, useEffect } from 'react'
import {
    ClipboardCheck,
    GraduationCap,
    Trophy,
    Calendar,
    Briefcase,
    ShieldCheck as ShieldCheck,
    Folder,
} from 'lucide-react';
import { Outlet, Link, Navigate } from 'react-router-dom';
import SideBar from '../common/Sidebar'


const AdminLayout = () => {

    return (
        <>
            {/* content area */}
            <main className="flex min-h-screen">
                <SideBar />

                <div className="flex-1 min-w-0 overflow-x-hidden">
                    <Outlet />
                </div>
            </main>
        </>
    )
}

export default AdminLayout