"use client";

import { useSession } from "next-auth/react";

export default function AdminDashboard() {
    const { data: session } = useSession();

    return (
        <div className="flex flex-col gap-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">careXplus Analytics</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium italic">Global overview of platform performance and financial health.</p>
                </div>
                <div className="flex gap-3">
                    <button className="bg-primary text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20 active:scale-[0.98] transition-all">
                        Download Report
                    </button>
                </div>
            </div>

            {/* Global Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <AdminStatCard icon="payments" label="Total GMV (Today)" value="৳72,450" trend="+12.5% from yesterday" color="blue" />
                <AdminStatCard icon="toll" label="Platform Commission" value="৳10,860" trend="15% Average Rate" color="orange" />
                <AdminStatCard icon="groups" label="Active Providers" value="142" trend="12 Doctors Pending Review" color="emerald" />
                <AdminStatCard icon="error" label="Open Disputes" value="3" trend="Needs Admin Attention" color="red" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Transactions Table */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-black">All Transactions</h3>
                            <button className="text-[10px] font-black uppercase text-primary tracking-widest hover:underline">View All</button>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-[10px] uppercase font-black text-slate-400 tracking-widest border-b border-slate-50 dark:border-slate-800">
                                        <th className="py-4">Source</th>
                                        <th className="py-4">Amount</th>
                                        <th className="py-4">Commission</th>
                                        <th className="py-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                                    {[
                                        { source: "Dr. Sarah Khan", amount: "1500", comm: "225", status: "PAID" },
                                        { source: "Popular Lab", amount: "800", comm: "120", status: "PENDING" },
                                        { source: "Dr. Ahmed Malik", amount: "1200", comm: "180", status: "PAID" },
                                        { source: "Evercare Lab", amount: "450", comm: "67.5", status: "FAILED" },
                                    ].map((t, idx) => (
                                        <tr key={idx}>
                                            <td className="py-4">
                                                <p className="text-sm font-black text-text-main dark:text-white">{t.source}</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Appt: #TXN-912{idx}</p>
                                            </td>
                                            <td className="py-4 font-black">৳{t.amount}</td>
                                            <td className="py-4 text-primary font-black">৳{t.comm}</td>
                                            <td className="py-4">
                                                <span className={`px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest ${t.status === 'PAID' ? 'bg-emerald-50 text-emerald-600' :
                                                        t.status === 'PENDING' ? 'bg-blue-50 text-blue-600' : 'bg-red-50 text-red-600'
                                                    }`}>
                                                    {t.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Verification Queue */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-primary to-blue-600 rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                        <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
                            <span className="material-symbols-outlined">verified_user</span>
                            Provider Verification
                        </h4>
                        <div className="space-y-4">
                            {[
                                { name: "Dr. Jamal Uddin", type: "Oncologist", date: "2h ago" },
                                { name: "Cure Diagnostic", type: "Full Lab", date: "5h ago" },
                            ].map((p, i) => (
                                <div key={i} className="p-4 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm group hover:bg-white/20 transition-all cursor-pointer">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-sm font-black tracking-tight">{p.name}</span>
                                        <span className="material-symbols-outlined text-sm">chevron_right</span>
                                    </div>
                                    <div className="flex justify-between items-center opacity-70">
                                        <p className="text-[10px] font-bold uppercase tracking-widest">{p.type}</p>
                                        <p className="text-[10px] font-bold uppercase tracking-widest">{p.date}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <button className="w-full mt-6 py-4 rounded-xl bg-white text-primary text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-[0.98] transition-all">
                            Go to Queue
                        </button>
                    </div>

                    <div className="bg-white dark:bg-[#1a2636] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm border-t-4 border-t-orange-500">
                        <h4 className="text-sm font-black uppercase text-slate-400 tracking-widest mb-4">Commission Settlement</h4>
                        <p className="text-xs font-bold text-slate-500 mb-6 leading-relaxed">
                            You have **৳2,450** in cash commissions owed by providers for manual bookings.
                        </p>
                        <button className="w-full py-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-[10px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all border border-slate-100 dark:border-slate-700">
                            Settle Commissions
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function AdminStatCard({ icon, label, value, trend, color }: { icon: string; label: string; value: string; trend: string; color: string }) {
    const colors: Record<string, string> = {
        blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
        emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
        orange: "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
        red: "bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400",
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
