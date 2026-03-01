import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Upload, FileImage, X, Sparkles, Image as ImageIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function UploadPlan() {
    const [files, setFiles] = useState<{ name: string; url: string; type: string }[]>([]);
    const [isDragging, setIsDragging] = useState(false);

    const handleFiles = useCallback((fileList: FileList) => {
        const newFiles = Array.from(fileList)
            .filter((f) => f.type.startsWith('image/') || f.type === 'application/pdf')
            .map((f) => ({
                name: f.name,
                url: URL.createObjectURL(f),
                type: f.type,
            }));
        setFiles((prev) => [...prev, ...newFiles]);
    }, []);

    const handleDrop = useCallback(
        (e: React.DragEvent) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files) handleFiles(e.dataTransfer.files);
        },
        [handleFiles],
    );

    const removeFile = (index: number) => {
        setFiles((prev) => prev.filter((_, i) => i !== index));
    };

    return (
        <div className="p-4 lg:p-8 max-w-3xl mx-auto space-y-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h1 className="font-heading text-2xl font-bold mb-1">Upload Floor Plan</h1>
                <p className="text-sm text-base-content/60">
                    Upload your floor plan image or PDF. AI will analyze and generate BOQ.
                </p>
            </motion.div>

            {/* Upload Zone */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <div
                    className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all cursor-pointer
            ${isDragging ? 'border-primary bg-primary/5 scale-[1.02]' : 'border-base-300 hover:border-primary/50 hover:bg-base-200/50'}`}
                    onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById('file-input')?.click()}
                >
                    <input
                        id="file-input"
                        type="file"
                        accept="image/*,.pdf"
                        multiple
                        className="hidden"
                        onChange={(e) => e.target.files && handleFiles(e.target.files)}
                    />

                    <div className="flex flex-col items-center gap-3">
                        <div className="p-4 rounded-full bg-primary/10">
                            <Upload size={32} className="text-primary" />
                        </div>
                        <div>
                            <p className="font-semibold">
                                {isDragging ? 'Drop files here' : 'Drag & drop your floor plan'}
                            </p>
                            <p className="text-xs text-base-content/50 mt-1">
                                Supports JPG, PNG, PDF — Max 10MB
                            </p>
                        </div>
                        <button type="button" className="btn btn-primary btn-sm mt-2">
                            <FileImage size={14} />
                            Browse Files
                        </button>
                    </div>
                </div>
            </motion.div>

            {/* Uploaded Files */}
            {files.length > 0 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="space-y-4"
                >
                    <h2 className="font-heading font-semibold">Uploaded Files ({files.length})</h2>

                    <div className="grid sm:grid-cols-2 gap-3">
                        {files.map((file, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="card bg-base-200 overflow-hidden"
                            >
                                {file.type.startsWith('image/') ? (
                                    <figure className="h-40 bg-base-300">
                                        <img
                                            src={file.url}
                                            alt={file.name}
                                            className="w-full h-full object-contain"
                                        />
                                    </figure>
                                ) : (
                                    <div className="h-40 bg-base-300 flex items-center justify-center">
                                        <ImageIcon size={40} className="text-base-content/20" />
                                    </div>
                                )}
                                <div className="card-body p-3">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-medium truncate flex-1">{file.name}</span>
                                        <button
                                            className="btn btn-ghost btn-xs btn-circle"
                                            onClick={() => removeFile(i)}
                                        >
                                            <X size={14} />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Analyze CTA */}
                    <Link
                        to="/analysis"
                        className="btn btn-primary btn-block"
                    >
                        <Sparkles size={18} />
                        Analyze with AI
                    </Link>
                </motion.div>
            )}

            {/* Tips */}
            <div className="card bg-base-200">
                <div className="card-body p-4 gap-2">
                    <h3 className="text-sm font-semibold">Tips for best results:</h3>
                    <ul className="text-xs text-base-content/60 space-y-1 list-disc list-inside">
                        <li>Upload clear, high-resolution floor plan images</li>
                        <li>Include dimensions and room labels in the plan</li>
                        <li>For multi-floor buildings, upload each floor separately</li>
                        <li>Side elevation views help with accurate wall height estimates</li>
                    </ul>
                </div>
            </div>
        </div>
    );
}
