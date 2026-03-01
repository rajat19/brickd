import { useState } from 'react';
import { motion } from 'framer-motion';
import { PackageCheck, Filter, Search, Truck, CheckCircle2, Clock, Plus } from 'lucide-react';
import { mockMaterials } from '../data/mockData';
import type { MaterialStatus } from '../types';

const statusConfig: Record<MaterialStatus, { label: string; color: string; icon: typeof CheckCircle2; badge: string }> = {
    procured: { label: 'Procured', color: '#22c55e', icon: CheckCircle2, badge: 'badge-success' },
    'in-transit': { label: 'In Transit', color: '#f59e0b', icon: Truck, badge: 'badge-warning' },
    pending: { label: 'Pending', color: '#94a3b8', icon: Clock, badge: 'badge-ghost' },
};

export default function MaterialTracker() {
    const [filter, setFilter] = useState<MaterialStatus | 'all'>('all');
    const [search, setSearch] = useState('');

    const filtered = mockMaterials.filter((m) => {
        const matchesFilter = filter === 'all' || m.status === filter;
        const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
            m.category.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const totalCost = mockMaterials.reduce((sum, m) => sum + m.estimatedCost, 0);
    const procuredCost = mockMaterials
        .filter((m) => m.status === 'procured')
        .reduce((sum, m) => sum + m.estimatedCost, 0);
    const procuredCount = mockMaterials.filter((m) => m.status === 'procured').length;
    const transitCount = mockMaterials.filter((m) => m.status === 'in-transit').length;
    const pendingCount = mockMaterials.filter((m) => m.status === 'pending').length;

    return (
        <div className="p-4 lg:p-8 max-w-4xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h1 className="font-heading text-2xl font-bold flex items-center gap-2">
                            <PackageCheck size={24} className="text-primary" />
                            Material Tracker
                        </h1>
                        <p className="text-sm text-base-content/60">Track procurement status for your project</p>
                    </div>
                    <button className="btn btn-primary btn-sm">
                        <Plus size={14} /> Add Material
                    </button>
                </div>
            </motion.div>

            {/* Summary Cards */}
            <div className="grid grid-cols-3 gap-3">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card bg-success/10 border border-success/20"
                >
                    <div className="card-body p-3 text-center">
                        <p className="text-2xl font-heading font-bold text-success">{procuredCount}</p>
                        <p className="text-[10px] text-success/70 uppercase tracking-wide">Procured</p>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className="card bg-warning/10 border border-warning/20"
                >
                    <div className="card-body p-3 text-center">
                        <p className="text-2xl font-heading font-bold text-warning">{transitCount}</p>
                        <p className="text-[10px] text-warning/70 uppercase tracking-wide">In Transit</p>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="card bg-base-200"
                >
                    <div className="card-body p-3 text-center">
                        <p className="text-2xl font-heading font-bold">{pendingCount}</p>
                        <p className="text-[10px] text-base-content/50 uppercase tracking-wide">Pending</p>
                    </div>
                </motion.div>
            </div>

            {/* Overall Progress */}
            <div className="card bg-base-200">
                <div className="card-body p-4">
                    <div className="flex justify-between text-sm mb-2">
                        <span>Budget Utilization</span>
                        <span className="font-semibold">
                            ₹{(procuredCost / 100000).toFixed(1)}L / ₹{(totalCost / 100000).toFixed(1)}L
                        </span>
                    </div>
                    <progress
                        className="progress progress-primary h-2"
                        value={procuredCost}
                        max={totalCost}
                    />
                </div>
            </div>

            {/* Search & Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
                <div className="join flex-1">
                    <div className="join-item flex items-center bg-base-200 px-3">
                        <Search size={14} className="text-base-content/40" />
                    </div>
                    <input
                        type="text"
                        placeholder="Search materials..."
                        className="input input-bordered join-item flex-1 input-sm"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="join">
                    <button className="btn btn-sm join-item text-xs">
                        <Filter size={12} />
                    </button>
                    {(['all', 'procured', 'in-transit', 'pending'] as const).map((f) => (
                        <button
                            key={f}
                            className={`btn btn-sm join-item text-xs ${filter === f ? 'btn-primary' : 'btn-ghost'}`}
                            onClick={() => setFilter(f)}
                        >
                            {f === 'all' ? 'All' : statusConfig[f].label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Materials List */}
            <div className="space-y-2">
                {filtered.map((mat, i) => {
                    const config = statusConfig[mat.status];
                    const Icon = config.icon;
                    const progress = (mat.procuredQty / mat.requiredQty) * 100;

                    return (
                        <motion.div
                            key={mat.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className="card bg-base-200 hover:bg-base-300 transition-colors"
                        >
                            <div className="card-body p-4 gap-2">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-3">
                                        <div
                                            className="p-2 rounded-lg"
                                            style={{ backgroundColor: `${config.color}15` }}
                                        >
                                            <Icon size={16} style={{ color: config.color }} />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-sm">{mat.name}</h3>
                                            <p className="text-[10px] text-base-content/50">{mat.category}</p>
                                        </div>
                                    </div>
                                    <span className={`badge badge-xs ${config.badge}`}>{config.label}</span>
                                </div>

                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-base-content/60">
                                        {mat.procuredQty} / {mat.requiredQty} {mat.unit}
                                    </span>
                                    <span className="font-medium">₹{(mat.estimatedCost / 1000).toFixed(0)}K</span>
                                </div>

                                <progress
                                    className={`progress h-1.5 ${mat.status === 'procured' ? 'progress-success' : mat.status === 'in-transit' ? 'progress-warning' : 'progress-primary'}`}
                                    value={progress}
                                    max={100}
                                />

                                {mat.vendor && (
                                    <p className="text-[10px] text-base-content/40">Vendor: {mat.vendor}</p>
                                )}
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}
