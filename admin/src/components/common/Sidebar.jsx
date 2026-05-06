

import React, { useState } from 'react';
import {
    ClipboardCheck,
    Briefcase,
    ShieldCheck,
    Folder,
    GraduationCap,
    PanelLeftClose,
    PanelLeftOpen,
    LayoutDashboard,
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const tabs = [
    {
        id: 'applies',
        label: 'Applies',
        icon: ClipboardCheck,
        to: '/',
        section: 'Main',
    },
    {
        id: 'services',
        label: 'Services',
        icon: Briefcase,
        to: '/services',
        section: 'Main',
    },
    {
        id: 'certificates',
        label: 'Certificates',
        icon: ShieldCheck,
        to: '/certificates',
        section: 'Resources',
    },
    {
        id: 'projects',
        label: 'Projects',
        icon: Folder,
        to: '/projects',
        section: 'Resources',
    },
    {
        id: 'courses',
        label: 'Courses',
        icon: GraduationCap,
        to: '/courses',
        section: 'Resources',
    },
];

const sections = ['Main', 'Resources'];

const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    const isActive = (to) => location.pathname === to;

    return (
        <aside
            className={`
                flex flex-col h-screen bg-white border-r border-gray-100
                transition-all duration-300 ease-in-out
                ${collapsed ? 'w-[68px]' : 'w-[260px]'}
                sticky top-0
            `}
        >
            {/* ── Top: Avatar + Brand ── */}
            <div className={`
                flex flex-col items-center gap-3
                px-5 py-7 border-b border-gray-100
                transition-all duration-300
                ${collapsed ? 'px-3 py-5' : ''}
            `}>

                {/*
                    ── Profile Image (uncomment when ready) ──
                    <div className={`
                        rounded-full overflow-hidden border border-gray-200 bg-gray-50
                        transition-all duration-300
                        ${collapsed ? 'w-10 h-10' : 'w-16 h-16'}
                    `}>
                        <img src="/your-image.jpg" alt="Profile" className="w-full h-full object-cover" />
                    </div>
                */}

                {/* Initials Avatar (placeholder) */}
                <div className={`
                    rounded-full bg-[#F8F8FA] border border-gray-200 flex items-center justify-center
                    font-medium text-[#171717] tracking-tight select-none
                    transition-all duration-300 flex-shrink-0
                    ${collapsed ? 'w-10 h-10 text-sm' : 'w-16 h-16 text-xl'}
                `}>
                    SS
                </div>

                {/* Brand name */}
                <span className={`
                    text-[#171717] font-medium text-[17px] tracking-tight whitespace-nowrap
                    transition-all duration-200
                    ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}
                `}>
                    SSIB
                </span>
            </div>

            {/* ── Navigation ── */}
            <nav className="flex-1 px-3 py-4 overflow-y-auto overflow-x-hidden">
                {sections.map((section) => {
                    const sectionTabs = tabs.filter((t) => t.section === section);
                    return (
                        <div key={section} className="mb-2">
                            {/* Section label */}
                            <p className={`
                                text-[10px] font-medium tracking-[0.08em] uppercase text-gray-400
                                px-2.5 pt-1 pb-2 whitespace-nowrap
                                transition-opacity duration-200
                                ${collapsed ? 'opacity-0' : 'opacity-100'}
                            `}>
                                {section}
                            </p>

                            {/* Tab links */}
                            {sectionTabs.map((tab) => {
                                const active = isActive(tab.to);
                                const Icon = tab.icon;
                                return (
                                    <Link
                                        key={tab.id}
                                        to={tab.to}
                                        className={`
                                            group relative flex items-center gap-3 w-full
                                            px-3 py-2.5 rounded-[10px] mb-0.5
                                            text-sm font-normal no-underline
                                            transition-all duration-150 ease-out overflow-hidden
                                            ${active
                                                ? 'bg-[#171717] text-white'
                                                : 'text-[#5D5D5D] hover:bg-[#F8F8FA] hover:text-[#171717]'
                                            }
                                            ${collapsed ? 'justify-center px-2' : ''}
                                        `}
                                    >
                                        {/* Active bar */}
                                        {active && (
                                            <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-white" />
                                        )}

                                        {/* Icon */}
                                        <span className={`
                                            flex items-center justify-center w-8 h-8 rounded-lg flex-shrink-0
                                            transition-transform duration-200
                                            ${!active ? 'group-hover:translate-x-0.5' : ''}
                                        `}>
                                            <Icon size={17} />
                                        </span>

                                        {/* Label */}
                                        <span className={`
                                            flex-1 whitespace-nowrap
                                            transition-all duration-150
                                            ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}
                                        `}>
                                            {tab.label}
                                        </span>

                                        {/* Dot indicator */}
                                        {!collapsed && (
                                            <span className={`
                                                w-1.5 h-1.5 rounded-full flex-shrink-0
                                                transition-colors duration-200
                                                ${active ? 'bg-white' : 'bg-gray-200 group-hover:bg-gray-400'}
                                            `} />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    );
                })}
            </nav>

            {/* ── Collapse Toggle ── */}
            <button
                onClick={() => setCollapsed((c) => !c)}
                className={`
                    mx-3 mb-5 flex items-center gap-2.5 px-3 py-2.5 rounded-[10px]
                    border border-gray-100 bg-transparent text-[#888888] text-[13px]
                    font-medium font-[inherit] cursor-pointer
                    transition-all duration-150 hover:bg-[#F8F8FA] hover:text-[#171717]
                    overflow-hidden whitespace-nowrap
                `}
            >
                <span className="flex-shrink-0 transition-transform duration-300">
                    {collapsed
                        ? <PanelLeftOpen size={17} />
                        : <PanelLeftClose size={17} />
                    }
                </span>
                <span className={`
                    transition-all duration-150
                    ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}
                `}>
                    Collapse
                </span>
            </button>
        </aside>
    );
};

export default Sidebar;