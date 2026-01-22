"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

interface LabTest {
    id: string;
    testName: string;
    patientId: string;
    patientName: string;
    status: string;
    testDate: string;
    price: number;
    createdAt: string;
}

export default function TestQueuePage() {
    const { data: session, status: authStatus } = useSession();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("All");
    const [tests, setTests] = useState<LabTest[]>([]);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);

    useEffect(() => {
        if (authStatus === "unauthenticated") {
            router.push("/auth/login");
        } else if (authStatus === "authenticated") {
            fetchTests();
        }
    }, [authStatus, router]);

    const fetchTests = async () => {
        try {
            const response = await fetch("/api/lab/dashboard");
            if (response.ok) {
                const data = await response.json();
                setTests(data.recentTests || []);
            }
        } catch (error) {
            console.error("Error fetching tests:", error);
        } finally {
            setLoading(false);
        }
    };

    const updateTestStatus = async (testId: string, newStatus: string) => {
        setUpdatingId(testId);
        try {
            const response = await fetch("/api/lab/tests/update-status", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ testId, status: newStatus }),
            });

            if (response.ok) {
                await fetchTests(); // Refresh data
                alert(`Status updated to ${newStatus}`);
            } else {
                alert("Failed to update status");
            }
        } catch (error) {
            console.error("Error updating status:", error);
            alert("Error updating status");
        } finally {
            setUpdatingId(null);
        }
    };

    const getNextStatus = (currentStatus: string): string => {
        const statusFlow = {
            "PENDING": "COLLECTED",
            "COLLECTED": "IN_LAB",
            "IN_LAB": "PROCESSING",
            "PROCESSING": "COMPLETED",
            "COMPLETED": "COMPLETED"
        };
        return statusFlow[currentStatus as keyof typeof statusFlow] || "PENDING";
    };

    const filteredTests = activeTab === "All" ? tests : tests.filter(test => test.status === activeTab);

    if (loading) {
        return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
    }

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Processing Queue</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">
                        Monitor and update the status of incoming laboratory samples. {tests.length} total tests.
                    </p>
                </div>
            </div>

            <div className="flex gap-4 p-1.5 bg-white dark:bg-[#1a2636] border border-slate-100 dark:border-slate-800 rounded-2xl w-fit overflow-x-auto">
                {["All", "PENDING", "COLLECTED", "IN_LAB", "PROCESSING", "COMPLETED"].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${activeTab === tab
                                ? "bg-primary text-white shadow-lg shadow-blue-500/10"
                                : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                            }`}
                    >
                        {tab} {tab !== "All" && `(${tests.filter(t => t.status === tab).length})`}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 gap-4">
                {filteredTests.length === 0 ? (
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] p-12 border border-slate-100 dark:border-slate-800 text-center">
                        <span className="material-symbols-outlined text-5xl text-slate-200 mb-4">science</span>
                        <p className="text-slate-400 font-bold">No tests in {activeTab === "All" ? "queue" : activeTab + " status"}</p>
                    </div>
                ) : (
                    filteredTests.map(test => (
                        <div key={test.id} className="bg-white dark:bg-[#1a2636] rounded-[2rem] p-6 lg:p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-8 group hover:border-primary transition-all">
                            <div className="flex items-center gap-8 flex-1">
                                <div className={`size-14 rounded-2xl flex items-center justify-center ${
                                    test.status === 'PENDING' ? 'bg-blue-50 text-blue-500' :
                                    test.status === 'PROCESSING' ? 'bg-orange-50 text-orange-500' :
                                    test.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-500' :
                                    'bg-primary/5 text-primary'
                                }`}>
                                    <span className="material-symbols-outlined">science</span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="text-lg font-black text-text-main dark:text-white">{test.patientName || `Patient ID: ${test.patientId.slice(0, 12)}...`}</h3>
                                    <div className="flex items-center gap-4 mt-1">
                                        <span className="text-[10px] font-black text-primary uppercase tracking-widest">{test.testName}</span>
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">৳{test.price}</span>
                                    </div>
                                    <p className="text-[9px] text-slate-400 mt-1">
                                        Booked: {new Date(test.createdAt).toLocaleDateString()} {new Date(test.createdAt).toLocaleTimeString()}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col lg:flex-row items-center gap-6 shrink-0">
                                <div className="text-center lg:text-right">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Status</p>
                                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                                        test.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-600' :
                                        test.status === 'PROCESSING' ? 'bg-orange-50 text-orange-600' :
                                        test.status === 'IN_LAB' ? 'bg-purple-50 text-purple-600' :
                                        test.status === 'COLLECTED' ? 'bg-yellow-50 text-yellow-600' :
                                        'bg-blue-50 text-blue-600'
                                    }`}>
                                        {test.status}
                                    </span>
                                </div>
                                <div className="flex gap-3">
                                    {test.status !== "COMPLETED" && (
                                        <button 
                                            onClick={() => updateTestStatus(test.id, getNextStatus(test.status))}
                                            disabled={updatingId === test.id}
                                            className="h-12 px-6 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-xs font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all disabled:opacity-50"
                                        >
                                            {updatingId === test.id ? "Updating..." : `→ ${getNextStatus(test.status)}`}
                                        </button>
                                    )}
                                    {test.status === "COMPLETED" && (
                                        <button className="h-12 px-6 rounded-xl bg-emerald-50 text-emerald-600 text-xs font-black uppercase tracking-widest flex items-center gap-2">
                                            <span className="material-symbols-outlined text-base">check_circle</span>
                                            Completed
                                        </button>
                                    )}
                                    <button 
                                        onClick={() => router.push(`/lab/upload?testId=${test.id}`)}
                                        className="size-12 rounded-xl bg-primary text-white flex items-center justify-center shadow-lg shadow-blue-500/10 hover:bg-blue-600 transition-all"
                                        title="Upload Report"
                                    >
                                        <span className="material-symbols-outlined">upload_file</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
