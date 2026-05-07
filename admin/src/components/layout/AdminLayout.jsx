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

const AdminLayout = () => {
    const [activeTab, setActiveTab] = useState('applies');
    const tabs = [
        {
            id: 'applies',
            label: 'Applies',
            icon: <ClipboardCheck size={18} />,
            gradient: 'from-[#ff6b6b] to-[#ee5253]',
            to: '/'
        },
        // {
        //     id: 'results',
        //     label: 'Results',
        //     icon: <Trophy size={18} />,
        //     gradient: 'from-[#4facfe] to-[#00f2fe]',
        //     to: '/results'
        // // },
        // {
        //     id: 'courses',
        //     label: 'Courses',
        //     icon: <GraduationCap size={18} />,
        //     gradient: 'from-[#795548] to-[#5D4037]',
        //     to: '/courses'
        // },
        // {
        //     id: 'events',
        //     label: 'Events',
        //     icon: <Calendar size={18} />,
        //     gradient: 'from-[#a18cd1] to-[#fbc2eb]',
        //     to: '/events'
        // },
        {
            id: 'services',
            label: 'Services',
            icon: <Briefcase size={18} />,
            gradient: 'from-[#43e97b] to-[#38f9d7]',
            to: '/services'
        },
        {
            id: 'certificates',
            label: 'Certificates',
            icon: <ShieldCheck size={18} />,
            gradient: 'from-[#fa709a] to-[#fee140]',
            to: '/certificates'
        },
        {
            id: 'projects',
            label: 'Projects',
            icon: <Folder size={18} />,
            gradient: 'from-[#fa709a] to-[#fee140]',
            to: '/projects'
        },
        {
            id: 'courses',
            label: 'Courses',
            icon: <Folder size={18} />,
            gradient: 'from-[#fa709a] to-[#fee140]',
            to: '/courses'
        },
    ];


    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-blue-50/50 to-white font-sans flex flex-col p-4 sm:pt-10 sm:px-12">

                {/* --- Header & Navigation --- */}
                <div className="w-full max-w-7xl mx-auto">

                    <header className="mb-6">
                        <h1 className="text-[#0056b3] text-xl sm:text-3xl font-extrabold tracking-tight">
                            Website Applies
                        </h1>
                        <p className="text-gray-500 text-xs sm:text-sm mt-1">
                            All website resources are present here.
                        </p>
                    </header>

                    {/* clickable Tabs Navigation hai*/}
                    <nav className="flex flex-wrap gap-2 sm:gap-4 mt-6">
                        {/* Clickable Tabs Navigation */}
                        {tabs.map((tab) => (
                            <Link
                                to={tab.to}
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`
                        group relative flex items-center gap-2 overflow-hidden
                        px-4 py-2 sm:px-6 sm:py-2.5 rounded-full text-sm sm:text-base font-semibold
                        transition-all duration-300 ease-out
                        ${activeTab === tab.id
                                        ? 'bg-gradient-to-r from-cyan-600 to-cyan-700 text-white shadow-lg ring-2 ring-offset-2 ring-cyan-400 scale-105 z-10'
                                        : 'bg-cyan-500 hover:bg-gradient-to-r hover:from-cyan-600 hover:to-cyan-700 hover:shadow-xl hover:-translate-y-1 active:scale-95'
                                    }
                    `}
                            >
                                {/* Shine/Hover Highlight Effect */}
                                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                {/* Icon Animation */}
                                <span className="group-hover:rotate-12 transition-transform duration-300">
                                    {tab.icon}
                                </span>

                                <span>{tab.label}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* content area */}
                <main className="flex-1 flex items-center justify-center w-full max-w-7xl mx-auto
                mt-2">
                    <div className="w-full min-h-[40vh] bg-white/40 rounded-3xl border border-white/60 flex items-center justify-center ">

                        <Outlet />

                    </div>
                </main>

            </div>
        </>
    )
}

export default AdminLayout