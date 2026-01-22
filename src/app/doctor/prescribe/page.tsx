"use client";

import { useState } from "react";

export default function PrescriptionFormPage() {
    const [medications, setMedications] = useState([{ name: "", dosage: "", duration: "" }]);

    const addMedication = () => {
        setMedications([...medications, { name: "", dosage: "", duration: "" }]);
    };

    const removeMedication = (index: number) => {
        setMedications(medications.filter((_, i) => i !== index));
    };

    return (
        <div className="flex flex-col gap-8 pb-20">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Create Prescription</h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-lg">Generate a digital prescription for your patient.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Patient & Diagnosis Info */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-sm space-y-8">
                        <div className="flex items-center gap-6 p-6 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-100 dark:border-slate-800/50">
                            <div className="size-16 rounded-2xl bg-primary text-white flex items-center justify-center text-2xl font-black shadow-lg shadow-blue-500/20">
                                MK
                            </div>
                            <div>
                                <h3 className="text-xl font-black">Morshed Khan</h3>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Patient ID: #PX-8271 • Age: 34 • Male</p>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormInput label="Vitals: BP" placeholder="e.g. 120/80" />
                                <FormInput label="Vitals: Pulse" placeholder="e.g. 72 bpm" />
                            </div>
                            <FormTextarea label="Clinical Findings / Diagnosis" placeholder="Describe the patient's symptoms and initial diagnosis..." rows={4} />
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-black">Medication</h3>
                                <button
                                    onClick={addMedication}
                                    className="flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-widest hover:underline"
                                >
                                    <span className="material-symbols-outlined text-sm">add</span>
                                    Add Medicine
                                </button>
                            </div>

                            <div className="space-y-4">
                                {medications.map((med, idx) => (
                                    <div key={idx} className="flex flex-col md:flex-row gap-4 p-6 bg-slate-50/50 dark:bg-slate-900/50 rounded-2xl border border-slate-50 dark:border-slate-800/50 relative group">
                                        <button
                                            onClick={() => removeMedication(idx)}
                                            className="absolute -right-2 -top-2 size-6 bg-red-50 text-red-500 rounded-full border border-red-100 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                                        >
                                            <span className="material-symbols-outlined text-sm">close</span>
                                        </button>
                                        <div className="flex-1">
                                            <FormInput label="Medicine Name" placeholder="e.g. Napa Extend" />
                                        </div>
                                        <div className="w-full md:w-32">
                                            <FormInput label="Dosage" placeholder="1+0+1" />
                                        </div>
                                        <div className="w-full md:w-32">
                                            <FormInput label="Duration" placeholder="7 Days" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-6">
                            <h3 className="text-xl font-black">Advice & Instructions</h3>
                            <FormTextarea placeholder="Additional instructions for the patient..." rows={3} />
                        </div>
                    </div>
                </div>

                {/* Action Sidebar */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-6">
                        <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-sm border-t-4 border-t-primary">
                            <h4 className="text-lg font-black mb-6">Prescription Options</h4>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Share with Patient</span>
                                    <button className="relative w-12 h-7 bg-primary rounded-full">
                                        <div className="absolute top-1 right-1 size-5 bg-white rounded-full shadow-sm"></div>
                                    </button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Add Clinic Pad</span>
                                    <button className="relative w-12 h-7 bg-slate-200 dark:bg-slate-800 rounded-full">
                                        <div className="absolute top-1 left-1 size-5 bg-white rounded-full shadow-sm"></div>
                                    </button>
                                </div>

                                <div className="pt-8 space-y-4">
                                    <button className="w-full py-4 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                                        <span className="material-symbols-outlined">save</span>
                                        Preview & Send
                                    </button>
                                    <button className="w-full py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-500 text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all">
                                        Discard Draft
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="p-8 bg-blue-50 dark:bg-blue-900/10 rounded-[2rem] border border-blue-100 dark:border-blue-900/30">
                            <div className="flex gap-4">
                                <span className="material-symbols-outlined text-primary">verified_user</span>
                                <div>
                                    <h5 className="text-sm font-bold text-blue-800 dark:text-blue-200">Digital Signature</h5>
                                    <p className="text-[10px] text-blue-600 dark:text-blue-400 font-bold mt-1 uppercase tracking-widest italic">Verified by careXplus</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function FormInput({ label, placeholder }: { label?: string; placeholder: string }) {
    return (
        <div className="space-y-2">
            {label && <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">{label}</label>}
            <input className="w-full h-12 px-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-slate-300" placeholder={placeholder} />
        </div>
    );
}

function FormTextarea({ label, placeholder, rows }: { label?: string; placeholder: string; rows: number }) {
    return (
        <div className="space-y-2">
            {label && <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">{label}</label>}
            <textarea rows={rows} className="w-full p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all placeholder:text-slate-300 resize-none" placeholder={placeholder} />
        </div>
    );
}
