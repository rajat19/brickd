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
} from 'lucide-react';

const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Home' },
    { to: '/new-project', icon: FolderPlus, label: 'New' },
    { to: '/upload', icon: Upload, label: 'Upload' },
    { to: '/analysis', icon: Sparkles, label: 'AI' },
    { to: '/boq', icon: FileSpreadsheet, label: 'BOQ' },
    { to: '/timeline', icon: CalendarClock, label: 'Timeline' },
    { to: '/materials', icon: PackageCheck, label: 'Materials' },
    { to: '/settings', icon: Settings, label: 'Settings' },
];

export default function BottomNav() {
    const location = useLocation();

    return (
        <nav className="btm-nav btm-nav-sm bg-base-200/80 backdrop-blur-xl border-t border-base-300 z-50 lg:hidden">
            {navItems.map((item) => {
                const isActive = location.pathname === item.to;
                return (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={`${isActive ? 'active text-primary' : 'text-base-content/60'} transition-colors`}
                    >
                        <item.icon size={18} strokeWidth={isActive ? 2.5 : 1.5} />
                        <span className="btm-nav-label text-[10px]">{item.label}</span>
                    </NavLink>
                );
            })}
        </nav>
    );
}
