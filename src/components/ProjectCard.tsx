import { motion } from 'framer-motion';
import { MapPin, Building2, Layers, ArrowRight } from 'lucide-react';
import type { Project } from '../types';
import { Link } from 'react-router-dom';

interface ProjectCardProps {
    project: Project;
    index: number;
}

const statusBadge: Record<string, string> = {
    planning: 'badge-warning',
    'in-progress': 'badge-info',
    completed: 'badge-success',
};

const statusLabel: Record<string, string> = {
    planning: 'Planning',
    'in-progress': 'In Progress',
    completed: 'Completed',
};

export default function ProjectCard({ project, index }: ProjectCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
        >
            <Link to="/boq" className="card bg-base-200 shadow-sm hover:shadow-md transition-all group">
                <div className="card-body p-4 gap-3">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                        <h3 className="card-title text-sm font-semibold leading-tight">{project.name}</h3>
                        <span className={`badge badge-sm ${statusBadge[project.status]}`}>
                            {statusLabel[project.status]}
                        </span>
                    </div>

                    {/* Meta */}
                    <div className="flex flex-wrap gap-3 text-xs text-base-content/60">
                        <span className="flex items-center gap-1">
                            <MapPin size={12} />
                            {project.city}, {project.state}
                        </span>
                        <span className="flex items-center gap-1">
                            <Building2 size={12} />
                            {project.plotSize} {project.plotUnit}
                        </span>
                        <span className="flex items-center gap-1">
                            <Layers size={12} />
                            {project.floors} Floors
                        </span>
                    </div>

                    {/* Budget & Progress */}
                    <div className="space-y-2">
                        <div className="flex justify-between text-xs">
                            <span className="text-base-content/60">Est. Cost</span>
                            <span className="font-semibold">
                                ₹{((project.totalEstimate || 0) / 100000).toFixed(1)}L
                            </span>
                        </div>
                        <progress
                            className="progress progress-primary h-1.5"
                            value={project.completionPercent}
                            max="100"
                        />
                        <div className="flex justify-between items-center">
                            <span className="text-[10px] text-base-content/40">
                                {project.completionPercent}% complete
                            </span>
                            <ArrowRight
                                size={14}
                                className="text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                            />
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
