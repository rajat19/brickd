import { motion } from 'framer-motion';
import { CalendarClock, CheckCircle2, CircleDot, Circle } from 'lucide-react';
import { mockTimeline } from '../data/mockData';

const statusIcon = {
    completed: CheckCircle2,
    'in-progress': CircleDot,
    upcoming: Circle,
};

const statusBadge = {
    completed: 'badge-success',
    'in-progress': 'badge-info',
    upcoming: 'badge-ghost',
};

export default function Timeline() {
    const totalWeeks = Math.max(...mockTimeline.map((p) => p.startWeek + p.durationWeeks));
    const currentWeek = 8; // Simulated current week

    return (
        <div className="p-4 lg:p-8 max-w-5xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h1 className="font-heading text-2xl font-bold mb-1 flex items-center gap-2">
                    <CalendarClock size={24} className="text-primary" />
                    Project Timeline
                </h1>
                <p className="text-sm text-base-content/60">
                    2BHK Residential — Estimated {totalWeeks} weeks ({Math.ceil(totalWeeks / 4)} months)
                </p>
            </motion.div>

            {/* Progress Overview */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card bg-base-200"
            >
                <div className="card-body p-4">
                    <div className="flex items-center justify-between text-sm">
                        <span>Overall Progress</span>
                        <span className="font-semibold">Week {currentWeek} of {totalWeeks}</span>
                    </div>
                    <progress
                        className="progress progress-primary h-2"
                        value={currentWeek}
                        max={totalWeeks}
                    />
                    <div className="flex gap-4 text-xs text-base-content/60 mt-1">
                        <span className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-success" /> Completed
                        </span>
                        <span className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-info" /> In Progress
                        </span>
                        <span className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-base-300" /> Upcoming
                        </span>
                    </div>
                </div>
            </motion.div>

            {/* Gantt Chart */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card bg-base-200 overflow-hidden"
            >
                <div className="card-body p-4">
                    <h3 className="font-heading font-semibold text-sm mb-4">Phase Timeline</h3>

                    {/* Week Headers */}
                    <div className="overflow-x-auto">
                        <div className="min-w-[600px]">
                            {/* Week scale */}
                            <div className="flex mb-2 pl-40">
                                {Array.from({ length: Math.ceil(totalWeeks / 4) }, (_, i) => (
                                    <div
                                        key={i}
                                        className="text-[10px] text-base-content/40 text-center"
                                        style={{ width: `${(4 / totalWeeks) * 100}%` }}
                                    >
                                        Month {i + 1}
                                    </div>
                                ))}
                            </div>

                            {/* Bars */}
                            <div className="space-y-2">
                                {mockTimeline.map((phase, i) => {
                                    const Icon = statusIcon[phase.status];
                                    const leftPercent = ((phase.startWeek - 1) / totalWeeks) * 100;
                                    const widthPercent = (phase.durationWeeks / totalWeeks) * 100;

                                    return (
                                        <motion.div
                                            key={phase.id}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.15 + i * 0.05 }}
                                            className="flex items-center gap-2 group"
                                        >
                                            {/* Phase Label */}
                                            <div className="w-40 shrink-0 flex items-center gap-2">
                                                <Icon
                                                    size={14}
                                                    className={
                                                        phase.status === 'completed'
                                                            ? 'text-success'
                                                            : phase.status === 'in-progress'
                                                                ? 'text-info'
                                                                : 'text-base-content/30'
                                                    }
                                                />
                                                <span className="text-xs truncate">{phase.name}</span>
                                            </div>

                                            {/* Bar */}
                                            <div className="flex-1 relative h-7">
                                                <motion.div
                                                    initial={{ scaleX: 0 }}
                                                    animate={{ scaleX: 1 }}
                                                    transition={{ delay: 0.3 + i * 0.05, duration: 0.4 }}
                                                    className="absolute h-full rounded-md cursor-pointer transition-all group-hover:h-8 group-hover:-translate-y-0.5"
                                                    style={{
                                                        left: `${leftPercent}%`,
                                                        width: `${widthPercent}%`,
                                                        backgroundColor: phase.status === 'upcoming' ? `${phase.color}40` : phase.color,
                                                        transformOrigin: 'left',
                                                    }}
                                                >
                                                    <div className="flex items-center h-full px-2">
                                                        <span className="text-[10px] text-white font-medium truncate drop-shadow-sm">
                                                            {phase.durationWeeks}w
                                                        </span>
                                                    </div>
                                                </motion.div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>

                            {/* Current week marker */}
                            <div className="relative mt-3 pl-40">
                                <div
                                    className="absolute top-0 w-0.5 h-full bg-error/50"
                                    style={{ left: `calc(160px + ${((currentWeek - 0.5) / totalWeeks) * 100}% * (100% - 160px) / 100%)` }}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Phase Details */}
            <div className="space-y-3">
                <h3 className="font-heading font-semibold text-sm">Phase Details</h3>
                {mockTimeline.map((phase, i) => (
                    <motion.div
                        key={phase.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.03 }}
                        className="card bg-base-200"
                    >
                        <div className="card-body p-4">
                            <div className="flex items-start justify-between">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-1 h-10 rounded-full"
                                        style={{ backgroundColor: phase.color }}
                                    />
                                    <div>
                                        <h4 className="font-semibold text-sm">{phase.name}</h4>
                                        <p className="text-xs text-base-content/50 mt-0.5">{phase.description}</p>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <span className={`badge badge-xs ${statusBadge[phase.status]}`}>
                                        {phase.status === 'in-progress' ? 'In Progress' : phase.status === 'completed' ? 'Done' : 'Upcoming'}
                                    </span>
                                    <span className="text-[10px] text-base-content/40">
                                        Week {phase.startWeek}–{phase.startWeek + phase.durationWeeks - 1} ({phase.durationWeeks}w)
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
