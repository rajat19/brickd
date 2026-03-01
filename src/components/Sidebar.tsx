import { NavLink, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    FolderPlus,
    Upload,
    FileSpreadsheet,
    CalendarClock,
    PackageCheck,
    Settings,
    Sparkles,
    BrickWall,
} from 'lucide-react';

const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/new-project', icon: FolderPlus, label: 'New Project' },
    { to: '/upload', icon: Upload, label: 'Upload Plan' },
    { to: '/analysis', icon: Sparkles, label: 'AI Analysis' },
    { to: '/boq', icon: FileSpreadsheet, label: 'BOQ Report' },
    { to: '/timeline', icon: CalendarClock, label: 'Timeline' },
    { to: '/materials', icon: PackageCheck, label: 'Materials' },
    { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
    const location = useLocation();

    return (
        <aside className="hidden lg:flex flex-col w-64 min-h-screen bg-base-200 border-r border-base-300 p-4">
            {/* Logo */}
            <div className="flex items-center gap-3 px-3 py-4 mb-6">
                <div className="bg-primary p-2 rounded-xl">
                    <BrickWall size={24} className="text-primary-content" />
                </div>
                <div>
                    <h1 className="font-heading text-xl font-bold tracking-tight">BRICKD</h1>
                    <p className="text-[10px] text-base-content/50 uppercase tracking-widest">
                        Construction AI
                    </p>
                </div>
            </div>

            {/* Nav Items */}
            <ul className="menu menu-md gap-1 flex-1">
                {navItems.map((item) => {
                    const isActive = location.pathname === item.to;
                    return (
                        <li key={item.to}>
                            <NavLink
                                to={item.to}
                                className={`${isActive ? 'active font-semibold' : ''} gap-3`}
                            >
                                <item.icon size={18} strokeWidth={isActive ? 2.5 : 1.5} />
                                {item.label}
                            </NavLink>
                        </li>
                    );
                })}
            </ul>

            {/* Footer */}
            <div className="px-3 py-4 border-t border-base-300 mt-4">
                <p className="text-xs text-base-content/40">v0.1.0 — Made for 🇮🇳 Builders</p>
            </div>
        </aside>
    );
}
