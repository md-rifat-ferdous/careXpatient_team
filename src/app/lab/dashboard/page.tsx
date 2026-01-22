"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface DashboardStats {
    totalTests: number;
    pendingTests: number;
    processingTests: number;
    completedTests: number;
    todayTests: number;
    recentTests: Array<{
        id: string;
        testName: string;
        patientId: string;
        status: string;
        createdAt: string;
    }>;
}

export default function LabDashboard() {
    const { data: session, status } = useSession();
    const router = useRouter();
    const [stats, setStats] = useState<DashboardStats>({
        totalTests: 0,
        pendingTests: 0,
        processingTests: 0,
        completedTests: 0,
        todayTests: 0,
        recentTests: [],
    });
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState<string | null>(null);

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/auth/login");
        } else if (status === "authenticated") {
            fetchDashboardData();
        }
    }, [status, router]);

    const fetchDashboardData = async () => {
        try {
            const response = await fetch("/api/lab/dashboard");
            if (response.ok) {
                const data = await response.json();
                setStats(data);
            }
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="flex items-center justify-center min-h-screen">Loading dashboard...</div>;
    }

    return (
        <div className="flex flex-col gap-8 p-6">
            {/* Welcome & Stats Overview */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">
                        Lab Dashboard: {session?.user?.name || "Lab Admin"} 🔬
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">
                        {stats.pendingTests > 0 
                            ? `You have ${stats.pendingTests} pending test(s) to process today`
                            : "All tests are up to date! 🎉"}
                    </p>
                </div>
                <div className="flex items-center gap-4 bg-blue-50 dark:bg-blue-900/20 p-6 rounded-[2rem] border border-blue-100 dark:border-blue-900/30">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-black text-blue-600/60 dark:text-blue-400/60 tracking-widest">Total Tests</span>
                        <span className="text-3xl font-black text-blue-700 dark:text-blue-400">{stats.totalTests}</span>
                    </div>
                    <div className="size-12 rounded-2xl bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
                        <span className="material-symbols-outlined">analytics</span>
                    </div>
                </div>
            </div>

            {/* Real Stats Grid from Database */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                    icon="pending" 
                    label="Pending Tests" 
                    value={stats.pendingTests.toString()} 
                    trend="Awaiting processing" 
                    color="blue"
                    onClick={() => setFilterStatus(filterStatus === "PENDING" ? null : "PENDING")}
                    isActive={filterStatus === "PENDING"}
                />
                <StatCard 
                    icon="sync" 
                    label="Processing" 
                    value={stats.processingTests.toString()} 
                    trend="In progress" 
                    color="orange"
                    onClick={() => setFilterStatus(filterStatus === "PROCESSING" ? null : "PROCESSING")}
                    isActive={filterStatus === "PROCESSING"}
                />
                <StatCard 
                    icon="check_circle" 
                    label="Completed" 
                    value={stats.completedTests.toString()} 
                    trend="Ready for delivery" 
                    color="emerald"
                    onClick={() => setFilterStatus(filterStatus === "COMPLETED" ? null : "COMPLETED")}
                    isActive={filterStatus === "COMPLETED"}
                />
                <StatCard 
                    icon="calendar_today" 
                    label="Today's Tests" 
                    value={stats.todayTests.toString()} 
                    trend="Received today" 
                    color="purple"
                    onClick={() => setFilterStatus(null)}
                    isActive={filterStatus === null}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Urgent Processing Queue */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between mb-8">
                            <div>
                                <h3 className="text-xl font-black">Recent Test Bookings</h3>
                                {filterStatus && (
                                    <p className="text-xs text-slate-500 mt-1">
                                        Showing <span className="font-bold">{filterStatus}</span> tests only
                                        <button 
                                            onClick={() => setFilterStatus(null)}
                                            className="ml-2 text-primary hover:underline"
                                        >
                                            Clear filter
                                        </button>
                                    </p>
                                )}
                            </div>
                            <span className="px-4 py-1.5 rounded-full bg-blue-50 text-blue-500 text-[10px] font-black uppercase tracking-widest">
                                {(filterStatus ? stats.recentTests.filter(t => t.status === filterStatus) : stats.recentTests).length} Test{(filterStatus ? stats.recentTests.filter(t => t.status === filterStatus) : stats.recentTests).length !== 1 ? 's' : ''}
                            </span>
                        </div>

                        <div className="space-y-4">
                            {(filterStatus ? stats.recentTests.filter(t => t.status === filterStatus) : stats.recentTests).length === 0 ? (
                                <div className="text-center py-10">
                                    <span className="material-symbols-outlined text-4xl text-slate-200 mb-2">science</span>
                                    <p className="text-sm font-bold text-slate-400 italic">No test bookings yet</p>
                                </div>
                            ) : (
                                (filterStatus ? stats.recentTests.filter(t => t.status === filterStatus) : stats.recentTests).map((test) => (
                                    <div key={test.id} className="flex items-center justify-between p-6 rounded-[2rem] bg-slate-50/50 dark:bg-slate-900/50 border border-slate-50 dark:border-slate-800/50 hover:border-primary/30 transition-all group">
                                        <div className="flex items-center gap-6">
                                            <div className={`size-12 rounded-2xl flex items-center justify-center ${
                                                test.status === 'PENDING' ? 'bg-blue-50 text-blue-500' :
                                                test.status === 'PROCESSING' ? 'bg-orange-50 text-orange-500' :
                                                'bg-emerald-50 text-emerald-500'
                                            }`}>
                                                <span className="material-symbols-outlined">biotech</span>
                                            </div>
                                            <div>
                                                <p className="text-base font-black text-text-main dark:text-white">{test.testName}</p>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                                                    Patient ID: {test.patientId.slice(0, 8)}...
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end gap-2 text-right">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                                test.status === 'PENDING' ? 'bg-blue-50 text-blue-500' :
                                                test.status === 'PROCESSING' ? 'bg-orange-50 text-orange-500' :
                                                'bg-emerald-50 text-emerald-500'
                                            }`}>
                                                {test.status}
                                            </span>
                                            <button className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline">
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="space-y-6">
                    <div className="bg-gradient-to-br from-[#1a2636] to-[#0f172a] rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl"></div>
                        <h4 className="text-lg font-bold mb-6">Quick Stats</h4>
                        <div className="space-y-4">
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm font-bold">Total Pending</span>
                                    <span className="text-2xl font-black text-primary">{stats.pendingTests}</span>
                                </div>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Need Processing</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm font-bold">In Progress</span>
                                    <span className="text-2xl font-black text-orange-400">{stats.processingTests}</span>
                                </div>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Currently Processing</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-sm font-bold">Completed</span>
                                    <span className="text-2xl font-black text-emerald-400">{stats.completedTests}</span>
                                </div>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Ready for Delivery</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => router.push('/lab/queue')}
                            className="w-full mt-6 py-3 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 transition-colors"
                        >
                            View Test Queue
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ icon, label, value, trend, color, onClick, isActive }: { icon: string; label: string; value: string; trend: string; color: string; onClick?: () => void; isActive?: boolean }) {
    const colors: Record<string, string> = {
        blue: "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
        emerald: "bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400",
        purple: "bg-purple-50 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
        orange: "bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
    };

    return (
        <div 
            onClick={onClick}
            className={`bg-white dark:bg-[#1a2636] p-6 rounded-[2rem] border shadow-sm hover:shadow-lg transition-all group ${onClick ? 'cursor-pointer' : ''} ${
                isActive ? 'border-primary ring-2 ring-primary/20' : 'border-slate-100 dark:border-slate-800'
            }`}
        >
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
