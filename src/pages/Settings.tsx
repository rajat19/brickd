import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Settings as SettingsIcon, Sun, Moon, Monitor, Globe, MapPin, User } from 'lucide-react';
import { indianStates } from '../data/mockData';

type ThemeOption = 'light' | 'dark' | 'corporate';

const themeOptions: { value: ThemeOption; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: 'Light', icon: Sun },
    { value: 'dark', label: 'Dark', icon: Moon },
    { value: 'corporate', label: 'Corporate', icon: Monitor },
];

export default function SettingsPage() {
    const [theme, setTheme] = useState<ThemeOption>(() => {
        return (document.documentElement.getAttribute('data-theme') as ThemeOption) || 'light';
    });
    const [language, setLanguage] = useState('en');
    const [state, setState] = useState('Madhya Pradesh');
    const [city, setCity] = useState('Indore');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('brickd-theme', theme);
    }, [theme]);

    return (
        <div className="p-4 lg:p-8 max-w-2xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h1 className="font-heading text-2xl font-bold flex items-center gap-2">
                    <SettingsIcon size={24} className="text-primary" />
                    Settings
                </h1>
                <p className="text-sm text-base-content/60 mt-1">Customize your BRICKD experience</p>
            </motion.div>

            {/* Theme */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card bg-base-200"
            >
                <div className="card-body p-5 gap-4">
                    <h3 className="font-heading font-semibold text-sm flex items-center gap-2">
                        <Sun size={16} /> Appearance
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                        {themeOptions.map((opt) => (
                            <button
                                key={opt.value}
                                onClick={() => setTheme(opt.value)}
                                className={`card p-4 text-center transition-all border-2 cursor-pointer
                  ${theme === opt.value ? 'border-primary bg-primary/10' : 'border-transparent bg-base-300'}`}
                            >
                                <opt.icon size={20} className="mx-auto mb-2" />
                                <span className="text-xs font-medium">{opt.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Language */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.05 }}
                className="card bg-base-200"
            >
                <div className="card-body p-5 gap-4">
                    <h3 className="font-heading font-semibold text-sm flex items-center gap-2">
                        <Globe size={16} /> Language
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { value: 'en', label: 'English', emoji: '🇬🇧' },
                            { value: 'hi', label: 'हिन्दी', emoji: '🇮🇳' },
                            { value: 'hinglish', label: 'Hinglish', emoji: '🔄' },
                        ].map((opt) => (
                            <button
                                key={opt.value}
                                onClick={() => setLanguage(opt.value)}
                                className={`card p-4 text-center transition-all border-2 cursor-pointer
                  ${language === opt.value ? 'border-primary bg-primary/10' : 'border-transparent bg-base-300'}`}
                            >
                                <span className="text-xl mb-1">{opt.emoji}</span>
                                <span className="text-xs font-medium">{opt.label}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Region */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="card bg-base-200"
            >
                <div className="card-body p-5 gap-4">
                    <h3 className="font-heading font-semibold text-sm flex items-center gap-2">
                        <MapPin size={16} /> Default Region
                    </h3>
                    <p className="text-xs text-base-content/60 -mt-2">
                        Used for localized material pricing and vendor suggestions
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3">
                        <div className="form-control">
                            <label className="label"><span className="label-text text-xs">State</span></label>
                            <select
                                className="select select-bordered select-sm w-full"
                                value={state}
                                onChange={(e) => {
                                    setState(e.target.value);
                                    setCity('');
                                }}
                            >
                                {Object.keys(indianStates).sort().map((s) => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-control">
                            <label className="label"><span className="label-text text-xs">City</span></label>
                            <select
                                className="select select-bordered select-sm w-full"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                            >
                                <option value="">Select city</option>
                                {indianStates[state]?.map((c) => (
                                    <option key={c} value={c}>{c}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Profile Placeholder */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="card bg-base-200"
            >
                <div className="card-body p-5 gap-4">
                    <h3 className="font-heading font-semibold text-sm flex items-center gap-2">
                        <User size={16} /> Profile
                    </h3>
                    <div className="flex items-center gap-4">
                        <div className="avatar placeholder">
                            <div className="bg-primary text-primary-content rounded-full w-12">
                                <span className="text-lg">B</span>
                            </div>
                        </div>
                        <div>
                            <p className="font-medium text-sm">Builder Account</p>
                            <p className="text-xs text-base-content/50">Sign in with Google or Phone OTP to save projects</p>
                        </div>
                    </div>
                    <button className="btn btn-primary btn-sm w-full sm:w-auto">
                        Sign In
                    </button>
                </div>
            </motion.div>

            {/* About */}
            <div className="text-center text-xs text-base-content/30 py-4">
                <p>BRICKD v0.1.0</p>
                <p>Made with ❤️ for Indian Builders</p>
            </div>
        </div>
    );
}
