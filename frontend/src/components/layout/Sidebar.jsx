import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, MessageSquare, PieChart, HeartHandshake, Info, LogOut } from 'lucide-react';
import { clsx } from 'clsx';
import { useAuth } from '../../context/AuthContext';

const Sidebar = () => {
    const { logout } = useAuth();

    const navItems = [
        { icon: Home, label: 'Dashboard', path: '/dashboard' },
        { icon: MessageSquare, label: 'New Session', path: '/chat' },
        { icon: PieChart, label: 'Summary', path: '/summary' },
        { icon: HeartHandshake, label: 'Support', path: '/support' },
        { icon: Info, label: 'About', path: '/about' },
    ];

    return (
        <div className="w-64 bg-surface/50 backdrop-blur-xl border-r border-white/5 flex flex-col h-screen relative z-20">
            <div className="p-6">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    VoiceTherapist
                </h1>
            </div>

            <nav className="flex-1 px-4 space-y-2">
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) =>
                            clsx(
                                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200",
                                isActive
                                    ? "bg-primary/20 text-indigo-300 border border-primary/20 shadow-[0_0_15px_rgba(99,102,241,0.2)]"
                                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                            )
                        }
                    >
                        <item.icon size={20} />
                        <span className="font-medium">{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div className="p-4 border-t border-white/5">
                <button
                    onClick={logout}
                    className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-red-400 w-full transition-colors hover:bg-white/5 rounded-xl"
                >
                    <LogOut size={20} />
                    <span>Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
