"use client";

import { useSession } from "next-auth/react";

export default function LabDashboard() {
    const { data: session } = useSession();

    return (
        <div className="flex flex-col gap-8">
            {/* Welcome & Queue Overview */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">
                        Lab Dashboard: {session?.user?.name || "Lab Admin"} 🔬
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium italic">
                        There are 12 pending samples to be processed today.
                    </p>
                </div>
                <div className="flex items-center gap-4 bg-blue-50 dark:bg-blue-900/20 p-6 rounded-[2rem] border border-blue-100 dark:border-blue-900/30">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-black text-blue-600/60 dark:text-blue-400/60 tracking-widest">Active Batch</span>
                        <span className="text-3xl font-black text-blue-700 dark:text-blue-400">#BTCH-22</span>
                    </div>
                    <div className="size-12 rounded-2xl bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <span className="material-symbols-outlined">analytics</span>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon="biotech" label="Pending Tests" value="24" trend="Average TAT: 4.2 hrs" color="blue" />
                <StatCard icon="check_circle" label="Reports Sent" value="86" trend="+15 since yesterday" color="emerald" />
                <StatCard icon="home_health" label="Home Collections" value="8" trend="4 currently in transit" color="purple" />
                <StatCard icon="warning" label="Low Inventory" value="3" trend="Reagents: Albumin, Lipase" color="orange" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Urgent Processing Queue */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-black">Urgent Processing Queue</h3>
                            <span className="px-4 py-1.5 rounded-full bg-red-50 text-red-500 text-[10px] font-black uppercase tracking-widest">Critical: 2</span>
                        </div>

                        <div className="space-y-4">
                            {[
                                { id: "S-1029", patient: "Morshed Khan", test: "Complete Blood Count", time: "2h remaining", priority: "High" },
                                { id: "S-1030", patient: "Fatima Begum", test: "Lipid Profile", time: "4h remaining", priority: "Medium" },
                                { id: "S-1031", patient: "Asif Iqbal", test: "HbA1c", time: "1h remaining", priority: "Urgent" },
                            ].map((item, idx) => (
                                <div key={idx} className="flex items-center justify-between p-6 rounded-[2rem] bg-slate-50/50 dark:bg-slate-900/50 border border-slate-50 dark:border-slate-800/50 hover:border-primary/30 transition-all group">
                                    <div className="flex items-center gap-6">
                                        <div className={`size-12 rounded-2xl flex items-center justify-center ${item.priority === 'Urgent' ? 'bg-red-50 text-red-500' : 'bg-primary/5 text-primary'}`}>
                                            <span className="material-symbols-outlined">{item.priority === 'Urgent' ? 'priority_high' : 'biotech'}</span>
                                        </div>
                                        <div>
                                            <p className="text-base font-black text-text-main dark:text-white">{item.patient}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{item.test} • ID: {item.id}</p>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end gap-2 text-right">
                                        <span className={`text-[10px] font-black uppercase tracking-widest ${item.priority === 'Urgent' ? 'text-red-500' : 'text-slate-400'}`}>{item.time}</span>
                                        <button className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline">Update Status</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Home Collection Tracker */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-[#1a2636] to-[#0f172a] rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
                        <h4 className="text-lg font-bold mb-6">Home Collections</h4>
                        <div className="space-y-4">
                            {[
                                { area: "Dhanmondi", count: 3, status: "Ongoing" },
                                { area: "Gulshan", count: 2, status: "Dispatched" },
                            ].map((c, i) => (
                                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-sm font-bold">{c.area}</span>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-primary">{c.count} Samples</span>
                                    </div>
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{c.status}</p>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-3 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-widest">Assign Technicians</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, label, value, trend, color }: { icon: string; label: string; value: string; trend: string; color: string }) {
    const colors: Record<string, string> = {
        blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
        emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
        purple: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
        orange: "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
    };

    return (
        <div className="bg-white dark:bg-[#1a2636] p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all group">
            <div className="flex items-center gap-4 mb-4">
                <div className={`size-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 ${colors[color]}`}>
                    <span className="material-symbols-outlined">{icon}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-black text-slate-400 tracking-widest">{label}</span>
                    <span className="text-2xl font-black text-text-main dark:text-white leading-none">{value}</span>
                </div>
            </div>
            <p className="text-[11px] font-bold text-slate-400 italic">{trend}</p>
        </div>
    );
}
