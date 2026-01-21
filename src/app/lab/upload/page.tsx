"use client";

import { useState } from "react";

export default function ReportUploadPage() {
    const [dragActive, setDragActive] = useState(false);

    return (
        <div className="flex flex-col gap-8 pb-20">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Upload Lab Report</h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-lg">Finalize tests and notify patients by uploading digital reports.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-sm space-y-8">
                        {/* Target Patient Selection */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-black">1. Select Sample / Patient</h3>
                            <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-100 dark:border-slate-800/50 flex flex-col md:flex-row items-center gap-6">
                                <div className="size-16 rounded-2xl bg-blue-500 text-white flex items-center justify-center text-xl font-black shadow-lg shadow-blue-500/20">
                                    MK
                                </div>
                                <div className="flex-1 text-center md:text-left">
                                    <h4 className="text-lg font-black">Morshed Khan</h4>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Sample ID: #S-1029 • Complete Blood Count</p>
                                </div>
                                <button className="text-primary font-black uppercase text-[10px] tracking-widest hover:underline">Change</button>
                            </div>
                        </div>

                        {/* Upload Section */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-black">2. Upload Result File (PDF)</h3>
                            <div
                                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                                onDragLeave={() => setDragActive(false)}
                                className={`h-64 rounded-[2rem] border-4 border-dashed transition-all flex flex-col items-center justify-center gap-4 ${dragActive ? "border-primary bg-primary/5" : "border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50"
                                    }`}
                            >
                                <div className="size-16 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-300 shadow-sm">
                                    <span className="material-symbols-outlined text-3xl">cloud_upload</span>
                                </div>
                                <div className="text-center">
                                    <p className="text-sm font-black text-text-main dark:text-white">Drag & drop report here</p>
                                    <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">or click to browse</p>
                                </div>
                            </div>
                        </div>

                        {/* Remarks Area */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-black">3. Technician Remarks</h3>
                            <textarea rows={4} className="w-full p-6 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-3xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all text-sm font-bold placeholder:text-slate-300 resize-none" placeholder="Any specific findings or notes for the doctor..." />
                        </div>
                    </div>
                </div>

                {/* Action Sidebar */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-6">
                        <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-sm border-t-4 border-t-blue-500">
                            <h4 className="text-lg font-black mb-6">Finalize Report</h4>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Notify Patient</span>
                                    <button className="relative w-12 h-7 bg-primary rounded-full">
                                        <div className="absolute top-1 right-1 size-5 bg-white rounded-full shadow-sm"></div>
                                    </button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Share with Doctor</span>
                                    <button className="relative w-12 h-7 bg-primary rounded-full">
                                        <div className="absolute top-1 right-1 size-5 bg-white rounded-full shadow-sm"></div>
                                    </button>
                                </div>

                                <div className="pt-8 space-y-4">
                                    <button className="w-full py-4 rounded-2xl bg-blue-500 text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                                        Publish Report
                                    </button>
                                    <button className="w-full py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-500 text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all">
                                        Discard
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
