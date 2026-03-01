import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileSpreadsheet, Download, Share2, Pencil, Check, X } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { mockBOQItems, categoryColors, categoryLabels } from '../data/mockData';
import type { BOQItem } from '../types';

export default function BOQReport() {
    const [items, setItems] = useState<BOQItem[]>(mockBOQItems);
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editValue, setEditValue] = useState<number>(0);

    const categories = [...new Set(items.map((i) => i.category))];
    const totalCost = items.reduce((sum, item) => sum + item.total, 0);

    // Chart data
    const chartData = categories.map((cat) => ({
        name: categoryLabels[cat] || cat,
        value: items.filter((i) => i.category === cat).reduce((sum, i) => sum + i.total, 0),
        color: categoryColors[cat] || '#64748b',
    }));

    const startEdit = (item: BOQItem) => {
        setEditingId(item.id);
        setEditValue(item.quantity);
    };

    const saveEdit = (id: string) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, quantity: editValue, total: editValue * item.unitRate }
                    : item,
            ),
        );
        setEditingId(null);
    };

    return (
        <div className="p-4 lg:p-8 max-w-5xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                    <div>
                        <h1 className="font-heading text-2xl font-bold flex items-center gap-2">
                            <FileSpreadsheet size={24} className="text-primary" />
                            BOQ Report
                        </h1>
                        <p className="text-sm text-base-content/60">2BHK Residential — Indore, MP</p>
                    </div>
                    <div className="flex gap-2">
                        <button className="btn btn-primary btn-sm">
                            <Download size={14} /> PDF
                        </button>
                        <button className="btn btn-outline btn-sm">
                            <Share2 size={14} /> Share
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Cost Summary + Chart */}
            <div className="grid lg:grid-cols-2 gap-4">
                {/* Summary */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card bg-base-200"
                >
                    <div className="card-body p-5">
                        <h3 className="font-heading font-semibold text-sm mb-3">Cost Summary</h3>
                        <div className="space-y-2">
                            {chartData.map((cat) => (
                                <div key={cat.name} className="flex items-center justify-between text-sm">
                                    <div className="flex items-center gap-2">
                                        <div
                                            className="w-3 h-3 rounded-sm"
                                            style={{ backgroundColor: cat.color }}
                                        />
                                        <span>{cat.name}</span>
                                    </div>
                                    <span className="font-semibold">₹{(cat.value / 1000).toFixed(0)}K</span>
                                </div>
                            ))}
                            <div className="divider my-1" />
                            <div className="flex items-center justify-between font-bold">
                                <span>Total</span>
                                <span className="text-primary text-lg">₹{(totalCost / 100000).toFixed(2)}L</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Pie Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="card bg-base-200"
                >
                    <div className="card-body p-5">
                        <h3 className="font-heading font-semibold text-sm mb-3">Cost Breakdown</h3>
                        <ResponsiveContainer width="100%" height={200}>
                            <PieChart>
                                <Pie
                                    data={chartData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={50}
                                    outerRadius={80}
                                    paddingAngle={3}
                                    dataKey="value"
                                >
                                    {chartData.map((entry, index) => (
                                        <Cell key={index} fill={entry.color} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    formatter={(value) => `₹${(Number(value) / 1000).toFixed(0)}K`}
                                    contentStyle={{
                                        borderRadius: '8px',
                                        fontSize: '12px',
                                        border: 'none',
                                    }}
                                />
                                <Legend
                                    iconSize={8}
                                    wrapperStyle={{ fontSize: '11px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* BOQ Tables by Category */}
            {categories.map((cat, i) => {
                const catItems = items.filter((item) => item.category === cat);
                const catTotal = catItems.reduce((sum, item) => sum + item.total, 0);

                return (
                    <motion.div
                        key={cat}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 + i * 0.05 }}
                        className="card bg-base-200"
                    >
                        <div className="card-body p-4">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="font-heading font-semibold text-sm flex items-center gap-2">
                                    <div
                                        className="w-2.5 h-2.5 rounded-full"
                                        style={{ backgroundColor: categoryColors[cat] }}
                                    />
                                    {categoryLabels[cat]}
                                </h3>
                                <span className="badge badge-ghost text-xs">₹{(catTotal / 1000).toFixed(0)}K</span>
                            </div>

                            <div className="overflow-x-auto">
                                <table className="table table-xs">
                                    <thead>
                                        <tr className="text-base-content/50">
                                            <th>Material</th>
                                            <th>Specification</th>
                                            <th className="text-right">Qty</th>
                                            <th>Unit</th>
                                            <th className="text-right">Rate ₹</th>
                                            <th className="text-right">Total ₹</th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {catItems.map((item) => (
                                            <tr key={item.id} className="hover">
                                                <td className="font-medium text-xs">{item.material}</td>
                                                <td className="text-[10px] text-base-content/50 max-w-32 truncate">
                                                    {item.specification}
                                                </td>
                                                <td className="text-right">
                                                    {editingId === item.id ? (
                                                        <input
                                                            type="number"
                                                            className="input input-xs input-bordered w-20 text-right"
                                                            value={editValue}
                                                            onChange={(e) => setEditValue(Number(e.target.value))}
                                                            autoFocus
                                                        />
                                                    ) : (
                                                        item.quantity
                                                    )}
                                                </td>
                                                <td className="text-base-content/60 text-xs">{item.unit}</td>
                                                <td className="text-right text-xs">₹{item.unitRate.toLocaleString()}</td>
                                                <td className="text-right font-semibold text-xs">
                                                    ₹{item.total.toLocaleString()}
                                                </td>
                                                <td>
                                                    {editingId === item.id ? (
                                                        <div className="flex gap-1">
                                                            <button
                                                                className="btn btn-ghost btn-xs btn-circle"
                                                                onClick={() => saveEdit(item.id)}
                                                            >
                                                                <Check size={12} className="text-success" />
                                                            </button>
                                                            <button
                                                                className="btn btn-ghost btn-xs btn-circle"
                                                                onClick={() => setEditingId(null)}
                                                            >
                                                                <X size={12} className="text-error" />
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <button
                                                            className="btn btn-ghost btn-xs btn-circle"
                                                            onClick={() => startEdit(item)}
                                                        >
                                                            <Pencil size={12} />
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
