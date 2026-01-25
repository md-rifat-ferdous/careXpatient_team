"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";

interface DoctorStats {
    todayCount: number;
    totalCount: number;
    pendingCount: number;
    todayEarnings: number;
    pendingBalance: number;
    totalEarnings: number;
    schedule: Array<{
        id: string;
        time: string;
        patient: string;
        type: string;
        status: string;
    }>;
}

export default function DoctorDashboard() {
    const { data: session } = useSession();
    const [stats, setStats] = useState<DoctorStats | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchStats = async () => {
        try {
            const res = await fetch("/api/doctor/stats");
            const data: DoctorStats = await res.json();
            setStats(data);
        } catch (error) {
            console.error("Error fetching stats:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
        // Auto-refresh every 30 seconds
        const interval = setInterval(fetchStats, 30000);
        return () => clearInterval(interval);
    }, []);

    const handleRefresh = async () => {
        setLoading(true);
        await fetchStats();
    };

    if (loading) return <div className="p-20 text-center animate-pulse">Loading dashboard...</div>;
    if (!stats) return <div className="p-20 text-center">Failed to load dashboard data.</div>;

    return (
        <div className="flex flex-col gap-8">
            {/* Welcome & Earnings Header */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">
                        Welcome back, {session?.user?.name || "Doctor"} 👋
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium italic">
                        You have {stats.todayCount} appointments scheduled for today.
                    </p>
                </div>
                <div className="flex items-center gap-4 bg-emerald-50 dark:bg-emerald-900/20 p-6 rounded-[2rem] border border-emerald-100 dark:border-emerald-900/30">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-black text-emerald-600/60 dark:text-emerald-400/60 tracking-widest">Today&apos;s Earnings</span>
                        <span className="text-3xl font-black text-emerald-700 dark:text-emerald-400">৳{stats.todayEarnings.toFixed(2)}</span>
                    </div>
                    <button 
                        onClick={handleRefresh}
                        className="size-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-500/20 hover:bg-emerald-600 transition-all"
                    >
                        <span className="material-symbols-outlined">refresh</span>
                    </button>
                </div>
            </div>

            {/* Earnings Breakdown Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <EarningsCard 
                    label="Today's Earnings" 
                    amount={stats.todayEarnings} 
                    icon="today" 
                    color="emerald"
                />
                <EarningsCard 
                    label="Pending Balance" 
                    amount={stats.pendingBalance} 
                    icon="hourglass_bottom" 
                    color="amber"
                />
                <EarningsCard 
                    label="Total Earnings" 
                    amount={stats.totalEarnings} 
                    icon="trending_up" 
                    color="blue"
                />
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon="event_upcoming" label="Total Apps" value={stats.totalCount} trend="+12% from last week" color="blue" />
                <StatCard icon="groups" label="New Patients" value={stats.totalCount} trend="+5 this week" color="purple" />
                <StatCard icon="pending_actions" label="Pending" value={stats.pendingCount} trend="Wait time: 15 min" color="orange" />
                <StatCard icon="star" label="Rating" value="4.9" trend="Based on 120 reviews" color="yellow" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Next Patient Card */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-bl-full blur-3xl"></div>

                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-black">Up Next</h3>
                            <span className="px-4 py-1.5 rounded-full bg-blue-50 text-primary text-[10px] font-black uppercase tracking-widest animate-pulse">In 5 Minutes</span>
                        </div>

                        <div className="flex flex-col md:flex-row items-center gap-8">
                            <div className="size-24 rounded-[2rem] bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 text-3xl font-black shadow-inner">
                                MK
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h4 className="text-2xl font-black">Morshed Khan</h4>
                                <p className="text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1">Patient ID: #PX-8271</p>
                                <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-4">
                                    <span className="px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-[10px] font-bold text-slate-600">Male, 34yr</span>
                                    <span className="px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-[10px] font-bold text-slate-600">Type: Video Consult</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-3 w-full md:w-auto">
                                <button className="bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]">
                                    Start Session
                                </button>
                                <button className="bg-slate-50 dark:bg-slate-800 text-slate-500 px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all">
                                    View Medical Record
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Today&apos;s Schedule */}
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-black text-text-main dark:text-white">Today&apos;s Schedule</h3>
                            <button className="text-[10px] font-black uppercase text-primary tracking-widest hover:underline">View Full Calendar</button>
                        </div>

                        <div className="space-y-4">
                            {stats.schedule?.length > 0 ? (
                                stats.schedule.map((item, idx: number) => (
                                    <div key={idx} className="flex items-center justify-between p-5 rounded-[1.5rem] bg-slate-50/50 dark:bg-slate-900/50 border border-slate-50 dark:border-slate-800/50 hover:border-primary/30 transition-all group">
                                        <div className="flex items-center gap-6">
                                            <div className="text-center w-20">
                                                <p className="text-sm font-black text-primary">{item.time}</p>
                                            </div>
                                            <div className="w-px h-8 bg-slate-200 dark:bg-slate-800"></div>
                                            <div>
                                                <p className="text-base font-black text-text-main dark:text-white">{item.patient}</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{item.type} Visit • {item.status}</p>
                                            </div>
                                        </div>
                                        <button className="size-10 rounded-xl bg-white dark:bg-[#1a2636] border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-primary transition-colors">
                                            <span className="material-symbols-outlined text-[20px]">more_vert</span>
                                        </button>
                                    </div>
                                ))
                            ) : (
                                <div className="text-center py-10 text-slate-400 italic font-medium">No appointments scheduled.</div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Quick Actions Sidebar */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-[#1a2636] to-[#0f172a] rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden group">
                        <div className="absolute -left-8 -bottom-8 size-32 bg-primary/10 rounded-full blur-3xl"></div>
                        <div className="relative z-10 flex flex-col gap-6">
                            <h4 className="text-lg font-bold">Quick Actions</h4>
                            <div className="grid grid-cols-2 gap-4">
                                <QuickActionButton icon="add_notes" label="Prescription" />
                                <QuickActionButton icon="calendar_add_on" label="Add Slot" />
                                <QuickActionButton icon="history" label="Records" />
                                <QuickActionButton icon="settings" label="Settings" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <h4 className="text-lg font-bold mb-6">Patient Flow Insight</h4>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    <span>Peak Time</span>
                                    <span className="text-primary">10AM - 1PM</span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary w-[80%] rounded-full"></div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                                    <span>Video Consults</span>
                                    <span className="text-emerald-500">45%</span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className="h-full bg-emerald-500 w-[45%] rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, label, value, trend, color }: { icon: string; label: string; value: string; trend: string; color: string }) {
    const colors: Record<string, string> = {
        blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
        purple: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
        orange: "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
        yellow: "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/20 dark:text-yellow-400",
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

function QuickActionButton({ icon, label }: { icon: string; label: string }) {
    return (
        <button className="flex flex-col items-center justify-center gap-2 p-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all group">
            <span className="material-symbols-outlined text-primary group-hover:scale-110 transition-transform">{icon}</span>
            <span className="text-[9px] font-black uppercase tracking-tight">{label}</span>
        </button>
    );
}
function EarningsCard({ label, amount, icon, color }: { label: string; amount: number; icon: string; color: string }) {
    const colorConfig: Record<string, { bg: string; text: string; icon: string }> = {
        emerald: {
            bg: "bg-emerald-50 dark:bg-emerald-900/20",
            text: "text-emerald-700 dark:text-emerald-400",
            icon: "text-emerald-600 dark:text-emerald-400"
        },
        amber: {
            bg: "bg-amber-50 dark:bg-amber-900/20",
            text: "text-amber-700 dark:text-amber-400",
            icon: "text-amber-600 dark:text-amber-400"
        },
        blue: {
            bg: "bg-blue-50 dark:bg-blue-900/20",
            text: "text-blue-700 dark:text-blue-400",
            icon: "text-blue-600 dark:text-blue-400"
        }
    };

    const config = colorConfig[color] || colorConfig.blue;

    return (
        <div className={`${config.bg} p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all`}>
            <div className="flex items-center gap-4">
                <div className={`size-12 rounded-2xl ${config.bg} flex items-center justify-center`}>
                    <span className={`material-symbols-outlined ${config.icon}`}>{icon}</span>
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-black text-slate-500 dark:text-slate-400 tracking-widest">{label}</span>
                    <span className={`text-2xl font-black ${config.text} leading-none`}>৳{amount.toFixed(2)}</span>
                </div>
            </div>
        </div>
    );
}