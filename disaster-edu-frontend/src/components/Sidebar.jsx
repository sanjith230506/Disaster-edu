import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    BookOpen,
    Gamepad2,
    ActivitySquare,
    Users,
    Settings,
    LogOut,
    AlertTriangle,
    PhoneCall,
    Bot
} from 'lucide-react';

export default function Sidebar({ role }) {
    const location = useLocation();

    const getLinks = () => {
        const commonLinks = [
            { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
            { name: 'AI Assistant', path: '/ai-assistant', icon: Bot },
            { name: 'Emergency Contacts', path: '/contacts', icon: PhoneCall },
            { name: 'Real-time Alerts', path: '/alerts', icon: AlertTriangle },
        ];

        if (role === 'student') {
            return [
                ...commonLinks,
                { name: 'Learning Modules', path: '/modules', icon: BookOpen },
                { name: 'Drill Simulation', path: '/drills', icon: ActivitySquare },
                { name: 'Gamified Quiz', path: '/quiz', icon: Gamepad2 },
            ];
        }

        if (role === 'teacher') {
            return [
                ...commonLinks,
                { name: 'Class Analytics', path: '/analytics', icon: Users },
            ];
        }

        if (role === 'admin') {
            return [
                ...commonLinks,
                { name: 'User Management', path: '/users', icon: Users },
                { name: 'System Settings', path: '/settings', icon: Settings },
            ];
        }

        return commonLinks;
    };

    const links = getLinks();

    return (
        <aside className="w-64 bg-white border-r border-slate-100 h-[calc(100vh-73px)] sticky top-[73px] flex flex-col pt-6">
            <div className="px-4 mb-2">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Menu</p>
            </div>

            <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
                {links.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname === link.path;

                    return (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            state={{ role }}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${isActive
                                ? 'bg-primary/10 text-primary'
                                : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                        >
                            <Icon className={`h-5 w-5 ${isActive ? 'text-primary' : 'text-slate-400'}`} />
                            {link.name}
                        </NavLink>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-slate-100">
                <button
                    onClick={() => {
                        window.history.replaceState({}, document.title);
                        window.location.href = '/login';
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 w-full rounded-xl font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                    <LogOut className="h-5 w-5 text-slate-400 group-hover:text-red-500" />
                    Logout
                </button>
            </div>
        </aside>
    );
}
