import React, { useState, useEffect } from 'react'
import {
    ClipboardCheck,
    GraduationCap,
    Trophy,
    Calendar,
    Briefcase,
    ShieldCheck as ShieldCheck,
    Folder,
    Sidebar,
} from 'lucide-react';
import { Outlet, Link, Navigate } from 'react-router-dom';
import SideBar from '../common/Sidebar'



const AdminLayout = () => {


    return (
        <>

            {/* content area */}
            <main className="flex">
                <SideBar />

                <Outlet />
            </main>
        </>
    )
}

export default AdminLayout