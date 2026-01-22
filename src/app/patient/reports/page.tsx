"use client";

import { useState, useEffect } from "react";

interface LabTest {
    id: string;
    testName: string;
    testDate: string;
    status: string;
    result: string | null;
    reportUrl: string | null;
    remarks: string | null;
    price: number;
    createdAt: string;
}

export default function ReportsHistoryPage() {
    const [activeTab, setActiveTab] = useState("all");
    const [labTests, setLabTests] = useState<LabTest[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState<string | null>(null);

    useEffect(() => {
        fetchReports();
    }, []);

    const fetchReports = async () => {
        try {
            const res = await fetch("/api/patient/reports");
            const data = await res.json();
            setLabTests(data.tests || []);
        } catch (error) {
            console.error("Error fetching reports:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteTest = async (testId: string, testName: string, status: string) => {
        if (status !== "PENDING") {
            alert("You can only cancel tests that haven't started yet!");
            return;
        }

        if (!confirm(`Are you sure you want to cancel "${testName}"?`)) {
            return;
        }

        setDeleting(testId);
        try {
            const res = await fetch(`/api/patient/reports/delete?id=${testId}`, {
                method: "DELETE",
            });

            const data = await res.json();

            if (res.ok) {
                alert("Test booking cancelled successfully!");
                // Remove from local state
                setLabTests(prev => prev.filter(test => test.id !== testId));
            } else {
                alert(data.message || data.error || "Failed to cancel test");
            }
        } catch (error) {
            console.error("Delete error:", error);
            alert("An error occurred while cancelling the test");
        } finally {
            setDeleting(null);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case "COMPLETED":
                return "bg-green-50 text-green-600";
            case "PROCESSING":
                return "bg-blue-50 text-blue-600";
            case "IN_LAB":
                return "bg-yellow-50 text-yellow-600";
            case "COLLECTED":
                return "bg-purple-50 text-purple-600";
            case "PENDING":
                return "bg-slate-50 text-slate-600";
            default:
                return "bg-slate-50 text-slate-600";
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
            case "COMPLETED":
                return "Available";
            case "PROCESSING":
                return "Processing";
            case "IN_LAB":
                return "In Lab";
            case "COLLECTED":
                return "Collected";
            case "PENDING":
                return "Pending";
            default:
                return status;
        }
    };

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
                    <h3 className="text-xl font-bold">Lab Test Reports</h3>
                    <div className="relative w-full sm:w-64">
                        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
                        <input className="w-full h-10 pl-10 pr-4 bg-slate-50 dark:bg-slate-900 border-transparent rounded-xl text-xs font-bold focus:ring-primary focus:border-primary" placeholder="Search reports..." />
                    </div>
                </div>

                {loading ? (
                    <div className="p-20 text-center">
                        <p className="text-slate-400 font-bold">Loading reports...</p>
                    </div>
                ) : labTests.length === 0 ? (
                    <div className="p-20 text-center">
                        <p className="text-slate-400 font-bold">No lab test reports found</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b border-slate-50 dark:border-slate-800 text-[10px] uppercase font-black text-slate-400 tracking-widest">
                                    <th className="px-8 py-6">Test Type</th>
                                    <th className="px-8 py-6">Date Ordered</th>
                                    <th className="px-8 py-6">Status</th>
                                    <th className="px-8 py-6">Progress</th>
                                    <th className="px-8 py-6">Report</th>
                                    <th className="px-8 py-6">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                                {labTests.map((test) => (
                                    <tr key={test.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-3">
                                                <span className="material-symbols-outlined text-lg text-blue-600">biotech</span>
                                                <div>
                                                    <p className="font-bold text-sm text-slate-900 dark:text-white">{test.testName}</p>
                                                    <p className="text-xs font-medium text-slate-400">৳{test.price}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-bold text-slate-600 dark:text-slate-300">
                                                {new Date(test.createdAt).toLocaleDateString('en-US', {
                                                    day: '2-digit',
                                                    month: 'short',
                                                    year: 'numeric'
                                                })}
                                            </p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${getStatusColor(test.status)}`}>
                                                {getStatusText(test.status)}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2">
                                                <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                                    <div 
                                                        className={`h-full transition-all ${
                                                            test.status === "COMPLETED" ? "bg-green-500 w-full" :
                                                            test.status === "PROCESSING" ? "bg-blue-500 w-3/4" :
                                                            test.status === "IN_LAB" ? "bg-yellow-500 w-1/2" :
                                                            test.status === "COLLECTED" ? "bg-purple-500 w-1/4" :
                                                            "bg-slate-300 w-0"
                                                        }`}
                                                    ></div>
                                                </div>
                                                <span className="text-xs font-bold text-slate-400">
                                                    {test.status === "COMPLETED" ? "100%" :
                                                     test.status === "PROCESSING" ? "75%" :
                                                     test.status === "IN_LAB" ? "50%" :
                                                     test.status === "COLLECTED" ? "25%" : "0%"}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            {test.reportUrl ? (
                                                <a 
                                                    href={test.reportUrl} 
                                                    target="_blank" 
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-2 text-primary hover:underline text-xs font-black uppercase tracking-widest"
                                                >
                                                    <span className="material-symbols-outlined text-sm">download</span>
                                                    VIEW
                                                </a>
                                            ) : (
                                                <span className="text-xs font-bold text-slate-300">Pending</span>
                                            )}
                                        </td>
                                        <td className="px-8 py-6">
                                            {test.status === "PENDING" ? (
                                                <button
                                                    onClick={() => handleDeleteTest(test.id, test.testName, test.status)}
                                                    disabled={deleting === test.id}
                                                    className="flex items-center gap-2 px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-xl text-xs font-black uppercase tracking-widest transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                                >
                                                    <span className="material-symbols-outlined text-sm">
                                                        {deleting === test.id ? "hourglass_empty" : "delete"}
                                                    </span>
                                                    {deleting === test.id ? "Cancelling..." : "Cancel"}
                                                </button>
                                            ) : (
                                                <span className="text-xs font-bold text-slate-300">—</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {labTests.length > 0 && (
                    <div className="p-8 border-t border-slate-50 dark:border-slate-800">
                        <div className="bg-blue-50 dark:bg-blue-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-900/50">
                            <h4 className="font-black text-sm text-blue-900 dark:text-blue-100 mb-2">Test Progress Stages</h4>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
                                {[
                                    { stage: "PENDING", icon: "pending", label: "Pending" },
                                    { stage: "COLLECTED", icon: "check_circle", label: "Sample Collected" },
                                    { stage: "IN_LAB", icon: "science", label: "In Lab" },
                                    { stage: "PROCESSING", icon: "laboratory", label: "Processing" },
                                    { stage: "COMPLETED", icon: "task_alt", label: "Report Ready" },
                                ].map((item) => (
                                    <div key={item.stage} className="flex items-center gap-2">
                                        <span className="material-symbols-outlined text-blue-500 text-sm">{item.icon}</span>
                                        <span className="text-xs font-bold text-blue-700 dark:text-blue-300">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
