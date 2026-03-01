import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
    FolderPlus,
    Upload,
    FileSpreadsheet,
    IndianRupee,
    Building2,
    PackageCheck,
    TrendingUp,
    Sparkles,
} from 'lucide-react';
import StatCard from '../components/StatCard';
import ProjectCard from '../components/ProjectCard';
import { mockProjects } from '../data/mockData';

export default function Dashboard() {
    const totalEstimate = mockProjects.reduce((sum, p) => sum + (p.totalEstimate || 0), 0);

    return (
        <div className="p-4 lg:p-8 max-w-6xl mx-auto space-y-6">
            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/90 to-primary p-6 lg:p-10 text-primary-content"
            >
                <div className="relative z-10">
                    <h1 className="font-heading text-2xl lg:text-4xl font-bold mb-2">
                        Namaste! 🏗️
                    </h1>
                    <p className="text-primary-content/80 text-sm lg:text-base max-w-lg">
                        Your AI construction assistant for BOQ generation, cost estimation, and
                        project management. Built for Indian builders.
                    </p>
                    <div className="flex flex-wrap gap-3 mt-5">
                        <Link to="/new-project" className="btn btn-sm lg:btn-md bg-white/20 hover:bg-white/30 border-0 text-primary-content">
                            <FolderPlus size={16} />
                            New Project
                        </Link>
                        <Link to="/upload" className="btn btn-sm lg:btn-md btn-ghost text-primary-content border-primary-content/20">
                            <Upload size={16} />
                            Upload Plan
                        </Link>
                    </div>
                </div>
                {/* Decorative */}
                <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -right-5 -bottom-10 w-60 h-60 rounded-full bg-white/5 blur-3xl" />
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <StatCard
                    icon={Building2}
                    label="Projects"
                    value={mockProjects.length}
                    subtitle="Total active"
                    color="#f97316"
                />
                <StatCard
                    icon={IndianRupee}
                    label="Est. Cost"
                    value={`₹${(totalEstimate / 100000).toFixed(0)}L`}
                    subtitle="Combined estimates"
                    color="#22c55e"
                />
                <StatCard
                    icon={PackageCheck}
                    label="Materials"
                    value="10"
                    subtitle="Items tracked"
                    color="#3b82f6"
                />
                <StatCard
                    icon={TrendingUp}
                    label="Avg Progress"
                    value="47%"
                    subtitle="Across projects"
                    color="#8b5cf6"
                />
            </div>

            {/* Quick Actions */}
            <div>
                <h2 className="font-heading font-semibold text-lg mb-3">Quick Actions</h2>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                    {[
                        { to: '/new-project', icon: FolderPlus, label: 'New Project', desc: 'Start fresh', color: '#f97316' },
                        { to: '/upload', icon: Upload, label: 'Upload Plan', desc: 'Analyze with AI', color: '#3b82f6' },
                        { to: '/analysis', icon: Sparkles, label: 'AI Analysis', desc: 'Generate BOQ', color: '#8b5cf6' },
                        { to: '/boq', icon: FileSpreadsheet, label: 'View Reports', desc: 'BOQ & costs', color: '#22c55e' },
                    ].map((action, i) => (
                        <motion.div
                            key={action.to}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2 + i * 0.05 }}
                        >
                            <Link
                                to={action.to}
                                className="card bg-base-200 hover:bg-base-300 transition-colors shadow-sm"
                            >
                                <div className="card-body p-4 items-center text-center gap-2">
                                    <div
                                        className="p-3 rounded-xl"
                                        style={{ backgroundColor: `${action.color}15` }}
                                    >
                                        <action.icon size={22} style={{ color: action.color }} />
                                    </div>
                                    <h3 className="text-sm font-semibold">{action.label}</h3>
                                    <p className="text-[10px] text-base-content/50">{action.desc}</p>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Active Projects */}
            <div>
                <div className="flex items-center justify-between mb-3">
                    <h2 className="font-heading font-semibold text-lg">Your Projects</h2>
                    <Link to="/new-project" className="btn btn-ghost btn-xs text-primary">
                        + Add
                    </Link>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {mockProjects.map((project, i) => (
                        <ProjectCard key={project.id} project={project} index={i} />
                    ))}
                </div>
            </div>
        </div>
    );
}
