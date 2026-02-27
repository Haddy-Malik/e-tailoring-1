"use client";

import { useState } from "react";

export default function MeasurementsPage() {
    const [formData, setFormData] = useState({
        chest: "",
        waist: "",
        hips: "",
        shoulders: "",
        sleeve: "",
        length: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="pt-32 pb-20 animate-fade-in">
            <div className="container max-w-4xl">
                <header className="text-center mb-16">
                    <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Precision is Key</span>
                    <h1 className="text-5xl font-bold serif italic mb-6">Your Personal Profile</h1>
                    <p className="text-text-muted max-w-2xl mx-auto">
                        Please provide your measurements below. If you're unsure how to measure,
                        <button className="text-primary hover:underline ml-1">watch our guide</button>.
                    </p>
                </header>

                <div className="glass border border-glass-border p-12">
                    <form className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        {Object.keys(formData).map((key) => (
                            <div key={key} className="flex flex-col gap-3">
                                <label className="text-xs uppercase tracking-widest font-bold text-text-muted">
                                    {key} (inches)
                                </label>
                                <input
                                    type="number"
                                    name={key}
                                    value={formData[key as keyof typeof formData]}
                                    onChange={handleChange}
                                    placeholder="0.0"
                                    className="bg-background/50 border border-glass-border p-4 text-foreground focus:border-primary outline-none transition-colors"
                                />
                            </div>
                        ))}

                        <div className="col-span-1 md:col-span-2 pt-6">
                            <button
                                type="button"
                                className="w-full bg-primary text-background py-5 font-bold tracking-widest uppercase hover:bg-primary-hover transition-colors shadow-2xl"
                            >
                                Save Measurements
                            </button>
                        </div>
                    </form>
                </div>

                <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-8 border border-glass-border text-center">
                        <h4 className="font-bold uppercase tracking-widest text-xs mb-4">Master Tailor Review</h4>
                        <p className="text-sm text-text-muted">Every measurement is reviewed by our artisans before production begins.</p>
                    </div>
                    <div className="p-8 border border-glass-border text-center">
                        <h4 className="font-bold uppercase tracking-widest text-xs mb-4">Secure Data</h4>
                        <p className="text-sm text-text-muted">Your measurement profile is encrypted and only visible to your assigned tailor.</p>
                    </div>
                    <div className="p-8 border border-glass-border text-center">
                        <h4 className="font-bold uppercase tracking-widest text-xs mb-4">Tailor-Fit AI</h4>
                        <p className="text-sm text-text-muted">Our AI cross-references your data with thousands of body types for accuracy.</p>
                    </div>
                </div>
            </div>

            <style jsx>{`
        .pt-32 { padding-top: 8rem; }
        .pb-20 { padding-bottom: 5rem; }
        .mb-16 { margin-bottom: 4rem; }
        .mb-6 { margin-bottom: 1.5rem; }
        .mb-4 { margin-bottom: 1rem; }
        .mt-20 { margin-top: 5rem; }
        .max-w-4xl { max-width: 56rem; }
        .max-w-2xl { max-width: 42rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .grid { display: grid; }
        .grid-cols-1 { grid-template-columns: 1fr; }
        .gap-10 { gap: 2.5rem; }
        .gap-8 { gap: 2rem; }
        .p-12 { padding: 3rem; }
        .p-8 { padding: 2rem; }
        .p-4 { padding: 1rem; }
        .p-5 { padding: 1.25rem; }
        .pt-6 { padding-top: 1.5rem; }
        .w-full { width: 100%; }
        .text-center { text-align: center; }
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .gap-3 { gap: 0.75rem; }
        @media (min-width: 768px) {
          .md\:grid-cols-2 { grid-template-columns: repeat(2, 1fr); }
          .md\:grid-cols-3 { grid-template-columns: repeat(3, 1fr); }
          .md\:col-span-2 { grid-column: span 2 / span 2; }
        }
      `}</style>
        </div>
    );
}
