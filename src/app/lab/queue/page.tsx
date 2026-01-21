"use client";

import { useState } from "react";

const queueItems = [
    { id: "S-1029", patient: "Morshed Khan", test: "Complete Blood Count", date: "Today", status: "Collected", priority: "Urgent" },
    { id: "S-1030", patient: "Fatima Begum", test: "Lipid Profile", date: "Today", status: "In Lab", priority: "Normal" },
    { id: "S-1031", patient: "Asif Iqbal", test: "HbA1c", date: "Today", status: "Processing", priority: "High" },
    { id: "S-1032", patient: "Zakir Hossain", test: "Urine Routine", date: "Today", status: "Completed", priority: "Normal" },
];

export default function TestQueuePage() {
    const [activeTab, setActiveTab] = useState("All");

    const filteredItems = activeTab === "All" ? queueItems : queueItems.filter(item => item.status === activeTab);

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Processing Queue</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">Monitor and update the status of incoming laboratory samples.</p>
                </div>
            </div>

            <div className="flex gap-4 p-1.5 bg-white dark:bg-[#1a2636] border border-slate-100 dark:border-slate-800 rounded-2xl w-fit">
                {["All", "Collected", "In Lab", "Processing", "Completed"].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === tab
                                ? "bg-primary text-white shadow-lg shadow-blue-500/10"
                                : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-4">
                {filteredItems.map(item => (
                    <div key={item.id} className="bg-white dark:bg-[#1a2636] rounded-[2rem] p-6 lg:p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8 group hover:border-primary transition-all">
                        <div className="flex items-center gap-8 flex-1">
                            <div className={`size-14 rounded-2xl flex items-center justify-center ${item.priority === 'Urgent' ? 'bg-red-50 text-red-500' : 'bg-primary/5 text-primary'}`}>
                                <span className="material-symbols-outlined">{item.priority === 'Urgent' ? 'emergency' : 'science'}</span>
                            </div>
                            <div className="flex-1">
                                <h3 className="text-lg font-black text-text-main dark:text-white">{item.patient}</h3>
                                <div className="flex items-center gap-4 mt-1">
                                    <span className="text-[10px] font-black text-primary uppercase tracking-widest">{item.test}</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SID: {item.id}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col lg:flex-row items-center gap-6 shrink-0">
                            <div className="text-center lg:text-right">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${item.status === 'Completed' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                                    }`}>
                                    {item.status}
                                </span>
                            </div>
                            <div className="flex gap-3">
                                <button className="h-12 px-6 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all">
                                    Update Status
                                </button>
                                <button className="size-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-blue-500/10 hover:bg-blue-600 transition-all">
                                    <span className="material-symbols-outlined">upload_file</span>
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
