import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import BottomNav from '../components/BottomNav';
import { BrickWall } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function AppLayout() {
    return (
        <div className="flex min-h-screen bg-base-100">
            {/* Desktop Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-h-screen">
                {/* Mobile Header */}
                <header className="lg:hidden sticky top-0 z-40 bg-base-100/80 backdrop-blur-xl border-b border-base-300">
                    <div className="flex items-center justify-between px-4 py-3">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="bg-primary p-1.5 rounded-lg">
                                <BrickWall size={18} className="text-primary-content" />
                            </div>
                            <span className="font-heading font-bold text-lg tracking-tight">BRICKD</span>
                        </Link>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 pb-safe lg:pb-0">
                    <Outlet />
                </main>

                {/* Mobile Bottom Nav */}
                <BottomNav />
            </div>
        </div>
    );
}
