"use client";

import { useState } from "react";

const history = [
    {
        id: "1",
        type: "Lab Test",
        name: "Full Body Checkup",
        provider: "Popular Diagnostic",
        date: "12 Nov 2023",
        status: "Completed",
        result: "Available",
        color: "blue",
    },
    {
        id: "2",
        type: "Consultation",
        name: "Dr. Sarah Khan",
        provider: "Square Hospital",
        date: "10 Nov 2023",
        status: "Completed",
        result: "Follow-up",
        color: "emerald",
    },
    {
        id: "3",
        type: "Lab Test",
        name: "COVID-19 RT-PCR",
        provider: "Evercare Lab",
        date: "05 Nov 2023",
        status: "Completed",
        result: "Negative",
        color: "blue",
    },
];

export default function ReportsHistoryPage() {
    const [activeTab, setActiveTab] = useState("all");

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Reports & History</h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-lg">Your complete medical history, lab results, and consultation records.</p>
            </div>

            <div className="flex gap-4 p-1.5 bg-white dark:bg-[#1a2636] border border-slate-100 dark:border-slate-800 rounded-2xl w-fit">
                {["all", "lab tests", "consultations"].map(tab => (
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

            <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center sm:flex-row flex-col gap-4">
                    <h3 className="text-xl font-bold">Recent Records</h3>
                    <div className="relative w-full sm:w-64">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
                        <input className="w-full h-10 pl-10 pr-4 bg-slate-50 dark:bg-slate-900 border-transparent rounded-xl text-xs font-bold focus:ring-primary focus:border-primary" placeholder="Search records..." />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-50 dark:border-slate-800 text-[10px] uppercase font-black text-slate-400 tracking-widest">
                                <th className="px-8 py-6">Record Type</th>
                                <th className="px-8 py-6">Description</th>
                                <th className="px-8 py-6">Provider</th>
                                <th className="px-8 py-6">Date</th>
                                <th className="px-8 py-6">Result/Status</th>
                                <th className="px-8 py-6">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                            {history
                                .filter(item => {
                                    if (activeTab === "all") return true;
                                    if (activeTab === "lab tests") return item.type === "Lab Test";
                                    if (activeTab === "consultations") return item.type === "Consultation";
                                    return true;
                                })
                                .map(item => (
                                    <tr key={item.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className={`flex items-center gap-3 font-bold text-sm ${item.color === "blue" ? "text-blue-600" : "text-emerald-600"}`}>
                                                <span className="material-symbols-outlined text-lg">
                                                    {item.type === "Lab Test" ? "biotech" : "medication"}
                                                </span>
                                                {item.type}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-black text-text-main dark:text-white">{item.name}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-bold text-slate-500">{item.provider}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-bold text-slate-400">{item.date}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${item.result === "Negative" ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"
                                                }`}>
                                                {item.result}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <button className="flex items-center gap-2 text-primary hover:underline text-xs font-black uppercase tracking-widest">
                                                <span className="material-symbols-outlined text-sm">download</span>
                                                PDF
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                        </tbody>
                    </table>
                </div>

                <div className="p-8 border-t border-slate-50 dark:border-slate-800 flex justify-center">
                    <button className="text-xs font-black uppercase text-slate-400 tracking-widest hover:text-primary transition-colors">Load More History</button>
                </div>
            </div>
        </div>
    );
}
