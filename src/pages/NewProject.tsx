import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { ChevronRight, ChevronLeft, Check, MapPin, Building2, Layers, IndianRupee } from 'lucide-react';
import { indianStates } from '../data/mockData';
import { useNavigate } from 'react-router-dom';

interface FormData {
    name: string;
    plotSize: number;
    plotUnit: 'sqft' | 'sqyard';
    floors: number;
    constructionType: 'rcc' | 'load-bearing';
    use: 'residential' | 'commercial' | 'mixed';
    state: string;
    city: string;
    budgetLakh: number;
}

const steps = [
    { title: 'Project Info', icon: Building2 },
    { title: 'Location', icon: MapPin },
    { title: 'Details', icon: Layers },
    { title: 'Budget', icon: IndianRupee },
];

export default function NewProject() {
    const [step, setStep] = useState(0);
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<FormData>({
        defaultValues: {
            plotUnit: 'sqft',
            constructionType: 'rcc',
            use: 'residential',
            floors: 2,
            budgetLakh: 30,
        },
    });

    const selectedState = watch('state');

    const onSubmit = () => {
        navigate('/analysis');
    };

    const nextStep = () => setStep((s) => Math.min(s + 1, steps.length - 1));
    const prevStep = () => setStep((s) => Math.max(s - 1, 0));

    return (
        <div className="p-4 lg:p-8 max-w-2xl mx-auto">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h1 className="font-heading text-2xl font-bold mb-1">New Project</h1>
                <p className="text-sm text-base-content/60 mb-6">
                    Enter your project details and let AI generate the BOQ
                </p>
            </motion.div>

            {/* Step Indicator */}
            <div className="flex items-center justify-between mb-8">
                {steps.map((s, i) => (
                    <div key={i} className="flex items-center">
                        <button
                            onClick={() => setStep(i)}
                            className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all text-xs font-medium
                ${i === step ? 'bg-primary text-primary-content' : i < step ? 'bg-success/20 text-success' : 'bg-base-200 text-base-content/40'}`}
                        >
                            {i < step ? <Check size={14} /> : <s.icon size={14} />}
                            <span className="hidden sm:inline">{s.title}</span>
                        </button>
                        {i < steps.length - 1 && (
                            <div className={`w-6 lg:w-12 h-0.5 mx-1 ${i < step ? 'bg-success' : 'bg-base-300'}`} />
                        )}
                    </div>
                ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)}>
                <AnimatePresence mode="wait">
                    {step === 0 && (
                        <motion.div
                            key="step-0"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-4"
                        >
                            <div className="form-control">
                                <label className="label"><span className="label-text font-medium">Project Name</span></label>
                                <input
                                    type="text"
                                    placeholder="e.g., 2BHK Residential - Indore"
                                    className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                    {...register('name')}
                                />
                                {errors.name && <label className="label"><span className="label-text-alt text-error">{errors.name.message}</span></label>}
                            </div>

                            <div className="form-control">
                                <label className="label"><span className="label-text font-medium">Construction Type</span></label>
                                <div className="flex gap-3">
                                    {[
                                        { value: 'rcc', label: 'RCC Frame', desc: 'Reinforced Concrete' },
                                        { value: 'load-bearing', label: 'Load Bearing', desc: 'Brick walls' },
                                    ].map((opt) => (
                                        <label key={opt.value} className="flex-1 cursor-pointer">
                                            <input type="radio" value={opt.value} {...register('constructionType')} className="hidden peer" />
                                            <div className="card bg-base-200 peer-checked:bg-primary/10 peer-checked:border-primary border-2 border-transparent transition-all p-4">
                                                <p className="font-semibold text-sm">{opt.label}</p>
                                                <p className="text-xs text-base-content/50">{opt.desc}</p>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            <div className="form-control">
                                <label className="label"><span className="label-text font-medium">Intended Use</span></label>
                                <select className="select select-bordered w-full" {...register('use')}>
                                    <option value="residential">Residential</option>
                                    <option value="commercial">Commercial</option>
                                    <option value="mixed">Mixed Use</option>
                                </select>
                            </div>
                        </motion.div>
                    )}

                    {step === 1 && (
                        <motion.div
                            key="step-1"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-4"
                        >
                            <div className="form-control">
                                <label className="label"><span className="label-text font-medium">State</span></label>
                                <select className={`select select-bordered w-full ${errors.state ? 'select-error' : ''}`} {...register('state')}>
                                    <option value="">Select State</option>
                                    {Object.keys(indianStates).sort().map((state) => (
                                        <option key={state} value={state}>{state}</option>
                                    ))}
                                </select>
                                {errors.state && <label className="label"><span className="label-text-alt text-error">{errors.state.message}</span></label>}
                            </div>

                            <div className="form-control">
                                <label className="label"><span className="label-text font-medium">City</span></label>
                                <select
                                    className={`select select-bordered w-full ${errors.city ? 'select-error' : ''}`}
                                    {...register('city')}
                                    disabled={!selectedState}
                                >
                                    <option value="">Select City</option>
                                    {selectedState && indianStates[selectedState]?.map((city) => (
                                        <option key={city} value={city}>{city}</option>
                                    ))}
                                </select>
                                {errors.city && <label className="label"><span className="label-text-alt text-error">{errors.city.message}</span></label>}
                            </div>
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step-2"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-4"
                        >
                            <div className="form-control">
                                <label className="label"><span className="label-text font-medium">Plot Size</span></label>
                                <div className="join w-full">
                                    <input
                                        type="number"
                                        placeholder="1200"
                                        className={`input input-bordered join-item flex-1 ${errors.plotSize ? 'input-error' : ''}`}
                                        {...register('plotSize')}
                                    />
                                    <select className="select select-bordered join-item" {...register('plotUnit')}>
                                        <option value="sqft">sq ft</option>
                                        <option value="sqyard">sq yard</option>
                                    </select>
                                </div>
                                {errors.plotSize && <label className="label"><span className="label-text-alt text-error">{errors.plotSize.message}</span></label>}
                            </div>

                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium">Number of Floors</span>
                                    <span className="label-text-alt badge badge-ghost">{watch('floors')} floors</span>
                                </label>
                                <input
                                    type="range"
                                    min={1}
                                    max={6}
                                    className="range range-primary range-sm"
                                    {...register('floors')}
                                />
                                <div className="flex justify-between text-[10px] text-base-content/40 px-1 mt-1">
                                    {[1, 2, 3, 4, 5, 6].map((n) => (
                                        <span key={n}>{n}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step-3"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="space-y-4"
                        >
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium">Estimated Budget</span>
                                </label>
                                <div className="join w-full">
                                    <span className="join-item flex items-center bg-base-200 px-3 font-semibold text-sm">₹</span>
                                    <input
                                        type="number"
                                        placeholder="30"
                                        className={`input input-bordered join-item flex-1 ${errors.budgetLakh ? 'input-error' : ''}`}
                                        {...register('budgetLakh')}
                                    />
                                    <span className="join-item flex items-center bg-base-200 px-3 text-sm">Lakh</span>
                                </div>
                                {errors.budgetLakh && <label className="label"><span className="label-text-alt text-error">{errors.budgetLakh.message}</span></label>}
                            </div>

                            <div className="alert alert-info text-sm">
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span>AI will generate BOQ based on your budget. Final costs should be verified by a licensed engineer on-site.</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8">
                    <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={prevStep}
                        disabled={step === 0}
                    >
                        <ChevronLeft size={16} /> Back
                    </button>

                    {step < steps.length - 1 ? (
                        <button type="button" className="btn btn-primary" onClick={nextStep}>
                            Next <ChevronRight size={16} />
                        </button>
                    ) : (
                        <button type="submit" className="btn btn-primary">
                            <Check size={16} /> Generate BOQ
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
}
