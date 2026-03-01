import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, FileSpreadsheet, Download } from 'lucide-react';
import { Link } from 'react-router-dom';
import { mockBOQItems, categoryLabels } from '../data/mockData';
import type { BOQItem } from '../types';

export default function AIAnalysis() {
    const [items, setItems] = useState<BOQItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);

    // Simulate AI analysis with progressive loading
    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((p) => {
                if (p >= 100) {
                    clearInterval(interval);
                    setIsLoading(false);
                    setItems(mockBOQItems);
                    return 100;
                }
                return p + 4;
            });
        }, 100);

        return () => clearInterval(interval);
    }, []);

    const totalCost = items.reduce((sum, item) => sum + item.total, 0);
    const categories = [...new Set(items.map((i) => i.category))];

    return (
        <div className="p-4 lg:p-8 max-w-4xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h1 className="font-heading text-2xl font-bold mb-1 flex items-center gap-2">
                    <Sparkles size={24} className="text-primary" />
                    AI Analysis
                </h1>
                <p className="text-sm text-base-content/60">
                    Generating BOQ and cost estimation for your 2BHK RCC project
                </p>
            </motion.div>

            {/* Loading State */}
            {isLoading && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="card bg-base-200 p-8"
                >
                    <div className="flex flex-col items-center gap-4">
                        <div className="relative">
                            <div className="radial-progress text-primary" style={{ '--value': progress, '--size': '5rem' } as React.CSSProperties} role="progressbar">
                                {progress}%
                            </div>
                        </div>
                        <div className="text-center">
                            <p className="font-semibold text-sm">
                                {progress < 30 && 'Analyzing project specifications...'}
                                {progress >= 30 && progress < 60 && 'Calculating material quantities...'}
                                {progress >= 60 && progress < 90 && 'Estimating costs at current market rates...'}
                                {progress >= 90 && 'Finalizing BOQ report...'}
                            </p>
                            <p className="text-xs text-base-content/50 mt-1">This usually takes a few seconds</p>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* Results */}
            {!isLoading && items.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    {/* Summary Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        <div className="card bg-primary text-primary-content">
                            <div className="card-body p-4">
                                <p className="text-xs opacity-80">Total Estimate</p>
                                <p className="text-xl font-heading font-bold">₹{(totalCost / 100000).toFixed(1)}L</p>
                            </div>
                        </div>
                        <div className="card bg-base-200">
                            <div className="card-body p-4">
                                <p className="text-xs text-base-content/60">Items</p>
                                <p className="text-xl font-heading font-bold">{items.length}</p>
                            </div>
                        </div>
                        <div className="card bg-base-200">
                            <div className="card-body p-4">
                                <p className="text-xs text-base-content/60">Categories</p>
                                <p className="text-xl font-heading font-bold">{categories.length}</p>
                            </div>
                        </div>
                        <div className="card bg-base-200">
                            <div className="card-body p-4">
                                <p className="text-xs text-base-content/60">Per sq ft</p>
                                <p className="text-xl font-heading font-bold">₹{Math.round(totalCost / 1200)}</p>
                            </div>
                        </div>
                    </div>

                    {/* BOQ Preview Table */}
                    {categories.map((cat) => (
                        <div key={cat} className="card bg-base-200">
                            <div className="card-body p-4">
                                <h3 className="font-heading font-semibold text-sm mb-3 flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-primary" />
                                    {categoryLabels[cat] || cat}
                                </h3>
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
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {items
                                                .filter((i) => i.category === cat)
                                                .map((item) => (
                                                    <tr key={item.id}>
                                                        <td className="font-medium">{item.material}</td>
                                                        <td className="text-base-content/60 text-[10px]">{item.specification}</td>
                                                        <td className="text-right">{item.quantity}</td>
                                                        <td className="text-base-content/60">{item.unit}</td>
                                                        <td className="text-right">₹{item.unitRate.toLocaleString()}</td>
                                                        <td className="text-right font-semibold">₹{item.total.toLocaleString()}</td>
                                                    </tr>
                                                ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    ))}

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3">
                        <Link to="/boq" className="btn btn-primary flex-1 sm:flex-none">
                            <FileSpreadsheet size={16} />
                            View Full BOQ Report
                        </Link>
                        <button className="btn btn-outline flex-1 sm:flex-none">
                            <Download size={16} />
                            Export PDF
                        </button>
                    </div>

                    {/* Disclaimer */}
                    <div className="alert text-xs">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-info shrink-0 w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        <span>
                            This is an AI-generated estimate. Final BOQ should be verified by a licensed
                            engineer on-site. Rates are approximate and may vary by location and vendor.
                        </span>
                    </div>
                </motion.div>
            )}
        </div>
    );
}
