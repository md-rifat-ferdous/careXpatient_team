"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import Link from "next/link";

export default function PatientDashboard() {
    const { data: session } = useSession();
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await fetch("/api/patient/stats");
                const data = await res.json();
                setStats(data);
            } catch (error) {
                console.error("Error fetching stats:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return <div className="p-20 text-center animate-pulse">Loading dashboard...</div>;
    if (!stats) return <div className="p-20 text-center">Failed to load dashboard data.</div>;

    return (
        <div className="flex flex-col gap-8">
            {/* Welcome Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">
                        Hello, {session?.user?.name || "Patient"} 👋
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium italic">
                        Your health overview is ready. Have a great day!
                    </p>
                </div>
                <div className="flex gap-3">
                    <Link
                        href="/patient/doctors"
                        className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-2xl text-sm font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]"
                    >
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        Book Appointment
                    </Link>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    icon="calendar_today"
                    label="Upcoming"
                    value={stats.upcomingCount}
                    trend="Next visit"
                    color="blue"
                />
                <StatCard
                    icon="medication"
                    label="Prescriptions"
                    value={stats.prescriptionCount}
                    trend="Last added"
                    color="emerald"
                />
                <StatCard
                    icon="biotech"
                    label="Lab Reports"
                    value={stats.labCount}
                    trend="Total"
                    color="purple"
                />
                <StatCard
                    icon="payments"
                    label="Total Spent"
                    value={`৳${stats.totalSpent}`}
                    trend="Current month"
                    color="orange"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Quick Actions / Recent Activity */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <h3 className="text-xl font-bold mb-6">Recent Activity</h3>
                        {stats.activities?.length > 0 ? (
                            <div className="space-y-4">
                                {stats.activities.map((act: any, idx: number) => (
                                    <div key={idx} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-50 dark:border-slate-800/50">
                                        <div className="flex items-center gap-4">
                                            <div className="size-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                                                <span className="material-symbols-outlined text-lg">event</span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold">{act.title}</p>
                                                <p className="text-[10px] text-slate-400 font-medium">{act.date}</p>
                                            </div>
                                        </div>
                                        <span className="px-3 py-1 rounded-full bg-blue-50 text-primary text-[10px] font-black uppercase tracking-widest">{act.type}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-12 text-center">
                                <div className="size-16 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-300 mb-4">
                                    <span className="material-symbols-outlined text-4xl">history</span>
                                </div>
                                <p className="text-slate-500 font-medium">No recent activity found.</p>
                                <p className="text-xs text-slate-400 mt-1">Activities like bookings and reports will appear here.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar Cards (Health Tips, etc.) */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-primary to-blue-600 rounded-[2rem] p-8 text-white shadow-xl shadow-blue-500/10 relative overflow-hidden group">
                        <div className="absolute -right-8 -top-8 size-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
                        <div className="relative z-10">
                            <span className="material-symbols-outlined text-4xl mb-4">health_and_safety</span>
                            <h4 className="text-xl font-bold mb-2">Health Tip of the Day</h4>
                            <p className="text-blue-100 text-sm leading-relaxed mb-6 font-medium italic">
                                &quot;Stay hydrated! Drinking at least 8 glasses of water a day keeps your energy levels up and skin glowing.&quot;
                            </p>
                            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-xl text-xs font-bold transition-all">
                                Read More
                            </button>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm font-sans">
                        <h4 className="text-lg font-bold mb-4">Vitals Summary</h4>
                        <div className="space-y-4">
                            <VitalItem label="Blood Pressure" value="-- / --" color="red" />
                            <VitalItem label="Heart Rate" value="-- bpm" color="pink" />
                            <VitalItem label="Weight" value="-- kg" color="blue" />
                        </div>
                        <button className="w-full mt-6 py-3 rounded-xl border-2 border-slate-50 dark:border-slate-800 text-xs font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all">
                            Update Vitals
                        </button>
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

function VitalItem({ label, value, color }: { label: string; value: string; color: string }) {
    const dotColors: Record<string, string> = {
        red: "bg-red-500",
        pink: "bg-pink-500",
        blue: "bg-blue-500",
    };
    return (
        <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/50">
            <div className="flex items-center gap-3">
                <div className={`size-2 rounded-full ${dotColors[color]}`}></div>
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{label}</span>
            </div>
            <span className="text-sm font-black">{value}</span>
        </div>
    );
}
