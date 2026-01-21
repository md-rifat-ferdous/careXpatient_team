"use client";

import { useState } from "react";

const patients = [
    {
        id: "1",
        name: "Morshed Khan",
        age: "34",
        gender: "Male",
        lastVisit: "12 Nov 2023",
        visitType: "Video Consult",
        patientId: "#PX-8271",
        records: "12",
    },
    {
        id: "2",
        name: "Fatima Begum",
        age: "28",
        gender: "Female",
        lastVisit: "10 Nov 2023",
        visitType: "Chamber Visit",
        patientId: "#PX-1293",
        records: "5",
    },
    {
        id: "3",
        name: "Asif Iqbal",
        age: "45",
        gender: "Male",
        lastVisit: "05 Nov 2023",
        visitType: "Video Consult",
        patientId: "#PX-9928",
        records: "8",
    },
];

export default function PatientRecordsPage() {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredPatients = patients.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.patientId.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Patient Records</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">Access and manage medical histories of your consulted patients.</p>
                </div>
            </div>

            <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center sm:flex-row flex-col gap-4">
                    <div className="relative w-full sm:w-80 group">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                        <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-12 pl-12 pr-4 bg-slate-50 dark:bg-slate-900 border-transparent rounded-2xl text-xs font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all"
                            placeholder="Search by name or Patient ID..."
                        />
                    </div>
                    <button className="flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-widest hover:underline">
                        <span className="material-symbols-outlined text-sm">filter_list</span>
                        Sort: Recent
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-50 dark:border-slate-800 text-[10px] uppercase font-black text-slate-400 tracking-widest">
                                <th className="px-8 py-6">Patient Name</th>
                                <th className="px-8 py-6">Age / Gender</th>
                                <th className="px-8 py-6">ID</th>
                                <th className="px-8 py-6">Last Visit</th>
                                <th className="px-8 py-6">Total Records</th>
                                <th className="px-8 py-6">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                            {filteredPatients.map(p => (
                                <tr key={p.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-3">
                                            <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 font-black text-xs">
                                                {p.name.split(' ').map(n => n[0]).join('')}
                                            </div>
                                            <p className="text-sm font-black text-text-main dark:text-white hover:text-primary cursor-pointer transition-colors">{p.name}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-sm font-bold text-slate-500">{p.age}yr / {p.gender}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <p className="text-xs font-black text-slate-400 font-mono">{p.patientId}</p>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div>
                                            <p className="text-sm font-black text-text-main dark:text-white">{p.lastVisit}</p>
                                            <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{p.visitType}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-center">
                                        <span className="px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-[10px] font-bold text-slate-600">
                                            {p.records} Files
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex gap-2">
                                            <button title="View Records" className="size-10 rounded-xl bg-primary/5 text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-all">
                                                <span className="material-symbols-outlined text-lg">folder_open</span>
                                            </button>
                                            <button title="New Prescription" className="size-10 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-all">
                                                <span className="material-symbols-outlined text-lg">add_notes</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-8 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center">
                    <p className="text-xs font-bold text-slate-400 italic">Showing {filteredPatients.length} of 145 patients</p>
                    <div className="flex gap-2">
                        <button className="size-10 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-all">
                            <span className="material-symbols-outlined">chevron_left</span>
                        </button>
                        <button className="size-10 rounded-xl bg-primary text-white flex items-center justify-center font-black text-xs">1</button>
                        <button className="size-10 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:bg-slate-50 transition-all">
                            <span className="material-symbols-outlined">chevron_right</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
