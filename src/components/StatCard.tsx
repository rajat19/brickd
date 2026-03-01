import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
    icon: LucideIcon;
    label: string;
    value: string | number;
    subtitle?: string;
    color?: string;
    children?: ReactNode;
}

export default function StatCard({ icon: Icon, label, value, subtitle, color }: StatCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
        >
            <div className="card-body p-4 gap-2">
                <div className="flex items-center gap-3">
                    <div
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: color ? `${color}20` : undefined }}
                    >
                        <Icon size={20} style={{ color: color || 'currentColor' }} />
                    </div>
                    <span className="text-xs font-medium text-base-content/60 uppercase tracking-wide">
                        {label}
                    </span>
                </div>
                <p className="text-2xl font-heading font-bold">{value}</p>
                {subtitle && <p className="text-xs text-base-content/50">{subtitle}</p>}
            </div>
        </motion.div>
    );
}
