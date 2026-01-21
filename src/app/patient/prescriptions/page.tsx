"use client";

import { useState } from "react";

const prescriptions = [
    {
        id: "1",
        doctor: "Dr. Ayesha Rahman",
        specialty: "Cardiologist",
        chamber: "Dhaka Medical College",
        date: { day: "15", month: "Nov", year: "2023" },
        status: "Active",
        diagnosis: "Hypertension",
        medications: ["Bisoprolol 5mg", "Amlodipine 5mg"],
        verified: true,
    },
    {
        id: "2",
        doctor: "Dr. Rafiqul Islam",
        specialty: "General Physician",
        chamber: "Popular Diagnostic",
        date: { day: "20", month: "Oct", year: "2023" },
        status: "Archived",
        diagnosis: "Seasonal Flu",
        medications: ["Paracetamol 500mg", "Fexofenadine 120mg"],
        verified: false,
    },
];

export default function PrescriptionsPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredPrescriptions = prescriptions.filter(p =>
        p.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.diagnosis.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-8">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Prescriptions</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">
                        Digital archive of your medical prescriptions. Search by doctor, symptom, or date to find what you need.
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="hidden md:flex items-center gap-2 bg-white dark:bg-[#1a2636] border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-2xl text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm">
                        <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                        Filter by Date
                    </button>
                    <button className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-2xl text-sm font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        Add External
                    </button>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                </div>
                <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-full pl-16 pr-6 py-5 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2636] text-text-main dark:text-white placeholder:text-slate-400 focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all outline-none shadow-sm text-lg"
                    placeholder="Search by diagnosis or doctor name..."
                    type="text"
                />
                <div className="absolute inset-y-0 right-0 pr-6 flex items-center">
                    <span className="text-[10px] font-black tracking-tight text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">CTRL + K</span>
                </div>
            </div>

            {/* Prescriptions List */}
            <div className="flex flex-col gap-4">
                {filteredPrescriptions.length > 0 ? (
                    filteredPrescriptions.map((p) => (
                        <PrescriptionCard key={p.id} prescription={p} />
                    ))
                ) : (
                    <div className="text-center py-20 bg-white dark:bg-[#1a2636] rounded-[2rem] border border-dashed border-slate-200 dark:border-slate-800">
                        <span className="material-symbols-outlined text-4xl text-slate-300 mb-4">search_off</span>
                        <p className="text-slate-500 font-bold">No prescriptions found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function PrescriptionCard({ prescription: p }: { prescription: any }) {
    return (
        <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] border border-slate-100 dark:border-slate-800 p-6 flex flex-col md:flex-row gap-6 items-start md:items-center shadow-sm hover:border-primary/50 hover:shadow-xl hover:shadow-blue-500/5 transition-all group cursor-pointer relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>

            {/* Date block */}
            <div className={`flex flex-row md:flex-col items-center justify-center gap-3 md:gap-0 p-4 rounded-2xl w-full md:w-24 shrink-0 border transition-colors ${p.status === "Active"
                ? "bg-blue-50 border-blue-100 text-primary dark:bg-blue-900/20 dark:border-transparent dark:text-blue-400"
                : "bg-slate-50 border-slate-100 text-slate-400 dark:bg-slate-800/50 dark:border-transparent"
                }`}>
                <span className="text-2xl md:text-3xl font-black leading-none tracking-tighter">{p.date.day}</span>
                <span className="text-[10px] font-black uppercase tracking-widest">{p.date.month}</span>
                <span className="text-[10px] font-bold md:mt-1 opacity-70">{p.date.year}</span>
            </div>

            <div className="flex-1 min-w-0 flex flex-col gap-3 w-full">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="text-xl font-black text-text-main dark:text-white truncate">{p.doctor}</h3>
                            {p.verified && <span className="material-symbols-outlined text-primary text-lg">verified</span>}
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-bold mt-0.5 truncate">{p.specialty} • {p.chamber}</p>
                    </div>
                    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${p.status === "Active"
                        ? "bg-green-100/50 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                        : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                        }`}>
                        <span className={`size-1.5 rounded-full mr-2 ${p.status === "Active" ? "bg-green-500" : "bg-slate-400"}`}></span>
                        {p.status}
                    </span>
                </div>

                <div className="flex flex-wrap gap-2">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 text-xs font-bold text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800/50">
                        <span className="material-symbols-outlined text-[16px]">diagnosis</span>
                        {p.diagnosis}
                    </div>
                    {p.medications.map((med: string) => (
                        <div key={med} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 text-xs font-bold text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800/50">
                            <span className="material-symbols-outlined text-[16px]">medication</span>
                            {med}
                        </div>
                    ))}
                </div>
            </div>

            <div className="w-full md:w-auto mt-2 md:mt-0 flex shrink-0">
                <button className="w-full md:w-auto flex items-center justify-center gap-3 bg-primary/10 hover:bg-primary text-primary hover:text-white px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                    View
                </button>
            </div>
        </div>
    );
}
