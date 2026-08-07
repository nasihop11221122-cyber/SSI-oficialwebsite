import React, { useState, useEffect } from 'react';
import {
    ClipboardCheck, Briefcase, ShieldCheck,
    Folder, GraduationCap, Calendar,
    PanelLeftClose, PanelLeftOpen, LogOut,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import api from '../../services/api.js';

const tabs = [
    { id: 'applies', label: 'Applies', icon: ClipboardCheck, to: '/', section: 'Main' },
    { id: 'services', label: 'Services', icon: Briefcase, to: '/services', section: 'Main' },
    { id: 'certificates', label: 'Certificates', icon: ShieldCheck, to: '/certificates', section: 'Resources' },
    { id: 'projects', label: 'Projects', icon: Folder, to: '/projects', section: 'Resources' },
    { id: 'courses', label: 'Courses', icon: GraduationCap, to: '/courses', section: 'Resources' },
    { id: 'member', label: 'Member', icon: GraduationCap, to: '/Addmember', section: 'Resources' },
    { id: 'roadmaps', label: 'Rolebase roadmaps', icon: Folder, to: '/roadmaps', section: 'Resources' },
];

const sections = ['Main', 'Resources'];

// ─── Helper: get initials from full name ────────────────────────────────────
const getInitials = (name = "") =>
    name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase();

// ─────────────────────────────────────────────────────────────────────────────
const Sidebar = () => {
    const [collapsed, setCollapsed] = useState(false);
    const [user, setUser] = useState(null);
    const location = useLocation();
    const navigate = useNavigate();

    // ── All original logic — untouched ──
    const fetchingUser = async () => {
        try {
            const resp = await api.get('/auth/getMe');
            setUser(resp.data.user);
        } catch (error) {
            console.log(error.message);
            setUser(null);
        }
    };

    useEffect(() => {
        if (!user) fetchingUser();
    }, [location.pathname]);

    const isActive = (to) => location.pathname === to;

    // ── Logout handler ── 
    const handleLogout = async () => {
        try {
            await api.post('/auth/logout');
        }
        catch (_) { }
        navigate('/auth');
    };

    return (
        <aside
            className={`
                flex flex-col h-screen
                bg-secondary border-r border-border-light
                transition-all duration-300 ease-in-out
                sticky top-0 overflow-hidden
                ${collapsed ? 'w-[68px]' : 'w-[260px]'}
            `}
        >

            {/* ──────────────────────────────────────────────────────────────
                TOP: Profile card
                Shows avatar initials + full name + role/email on expanded.
                Collapses to just the avatar circle.
            ─────────────────────────────────────────────────────────────── */}
            <div className={`
                flex items-center gap-3
                border-b border-border-light
                transition-all duration-300 shrink-0
                ${collapsed ? 'px-3 py-4 justify-center' : 'px-5 py-5'}
            `}>

                {/* Avatar */}
                <div className={`
                    rounded-full
                    bg-primary
                    flex items-center justify-center
                    font-semibold text-text-primary
                    select-none shrink-0
                    transition-all duration-300
                    ${collapsed ? 'w-9 h-9 text-xs' : 'w-10 h-10 text-sm'}
                `}>
                    {user?.avatar ? (
                        <img
                            src={user.avatar}
                            alt={user.fullName}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        user ? getInitials(user.fullName) : "A"
                    )}


                </div>

                {/* Name + role — hidden when collapsed */}
                <div className={`
                    flex flex-col min-w-0
                    transition-all duration-200
                    ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}
                `}>
                    {/* Full name */}
                    <p className="text-text-dark font-semibold text-sm leading-tight truncate">
                        {user?.fullName ?? "Admin User"}
                    </p>

                    {/* Email */}
                    <p className="text-text-label text-[11px] truncate mt-0.5">
                        {user?.email ?? "admin@ssib.com"}
                    </p>

                    {/* Role badge */}
                    <span className="
                        mt-1.5 inline-flex items-center w-fit
                        px-2 py-0.5 rounded-full
                        bg-bg-section border border-border-light
                        text-text-label text-[10px] font-medium uppercase tracking-wider
                    ">
                        {user?.role ?? "Super Admin"}
                    </span>
                </div>
            </div>

            {/* ──────────────────────────────────────────────────────────────
                MIDDLE: Navigation — untouched
            ─────────────────────────────────────────────────────────────── */}
            <nav className="flex-1 px-3 py-4 overflow-y-auto overflow-x-hidden">
                {sections.map((section) => {
                    const sectionTabs = tabs.filter((t) => t.section === section);
                    return (
                        <div key={section} className="mb-2">
                            {/* Section label */}
                            <p className={`
                                text-[10px] font-medium tracking-[0.08em] uppercase text-text-label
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
                                                ? 'bg-primary text-text-primary'
                                                : 'text-text-muted hover:bg-bg-section hover:text-text-dark'
                                            }
                                            ${collapsed ? 'justify-center px-2' : ''}
                                        `}
                                    >
                                        {/* Active bar */}
                                        {active && (
                                            <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-text-primary" />
                                        )}

                                        {/* Icon */}
                                        <span className={`
                                            flex items-center justify-center w-8 h-8 rounded-lg shrink-0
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
                                                w-1.5 h-1.5 rounded-full shrink-0
                                                transition-colors duration-200
                                                ${active
                                                    ? 'bg-text-primary'
                                                    : 'bg-border-light group-hover:bg-text-label'
                                                }
                                            `} />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    );
                })}

                {/* ──────────────────────────────────────────────────────
                    Standalone Events button — navigates on click
                ─────────────────────────────────────────────────────── */}
                <button
                    onClick={() => navigate('/events')}
                    className={`
                        group relative flex items-center gap-3 w-full
                        px-3 py-2.5 rounded-[10px] mb-0.5
                        text-sm font-normal
                        cursor-pointer text-left
                        transition-all duration-150 ease-out overflow-hidden
                        ${isActive('/events')
                            ? 'bg-primary text-text-primary'
                            : 'text-text-muted hover:bg-bg-section hover:text-text-dark'
                        }
                        ${collapsed ? 'justify-center px-2' : ''}
                    `}
                >
                    {/* Active bar */}
                    {isActive('/events') && (
                        <span className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-full bg-text-primary" />
                    )}

                    {/* Icon */}
                    <span className={`
                        flex items-center justify-center w-8 h-8 rounded-lg shrink-0
                        transition-transform duration-200
                        ${!isActive('/events') ? 'group-hover:translate-x-0.5' : ''}
                    `}>
                        <Calendar size={17} />
                    </span>

                    {/* Label */}
                    <span className={`
                        flex-1 whitespace-nowrap
                        transition-all duration-150
                        ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}
                    `}>
                        Events
                    </span>

                    {/* Dot indicator */}
                    {!collapsed && (
                        <span className={`
                            w-1.5 h-1.5 rounded-full shrink-0
                            transition-colors duration-200
                            ${isActive('/events')
                                ? 'bg-text-primary'
                                : 'bg-border-light group-hover:bg-text-label'
                            }
                        `} />
                    )}
                </button>
            </nav>

            {/* ──────────────────────────────────────────────────────────────
                BOTTOM: Collapse toggle + Logout button
            ─────────────────────────────────────────────────────────────── */}
            <div className="px-3 pb-4 pt-2 border-t border-border-light flex flex-col gap-1 shrink-0">

                {/* Logout button */}
                <button
                    onClick={handleLogout}
                    className={`
                        flex items-center gap-2.5
                        px-3 py-2.5 rounded-[10px] w-full
                        text-[#F09595] text-[13px] font-medium
                        cursor-pointer transition-all duration-150
                        hover:bg-[#E24B4A]/08 hover:text-[#E24B4A]
                        border border-transparent
                        overflow-hidden whitespace-nowrap
                        ${collapsed ? 'justify-center px-2' : ''}
                    `}
                >
                    <span className="flex-shrink-0">
                        <LogOut size={16} />
                    </span>
                    <span className={`
                        transition-all duration-150
                        ${collapsed ? 'opacity-0 w-0 overflow-hidden' : 'opacity-100'}
                    `}>
                        Logout
                    </span>
                </button>

                {/* Collapse toggle */}
                <button
                    onClick={() => setCollapsed((c) => !c)}
                    className={`
                        flex items-center gap-2.5
                        px-3 py-2.5 rounded-[10px] w-full
                        border border-border-light
                        text-text-label text-[13px] font-medium
                        cursor-pointer transition-all duration-150
                        hover:bg-bg-section hover:text-text-dark
                        overflow-hidden whitespace-nowrap
                        ${collapsed ? 'justify-center px-2' : ''}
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

            </div>
        </aside>
    );
};

export default Sidebar;