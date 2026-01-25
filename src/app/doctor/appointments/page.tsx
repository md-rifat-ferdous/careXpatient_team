"use client";

import { useState, useEffect } from "react";

interface Toast {
    id: string;
    message: string;
    type: "success" | "error" | "info";
}

export default function DoctorAppointmentsPage() {
    const [appointments, setAppointments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("Upcoming");
    const [updating, setUpdating] = useState<string | null>(null);
    const [rejectModalOpen, setRejectModalOpen] = useState(false);
    const [rejectionReason, setRejectionReason] = useState("");
    const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
    const [toasts, setToasts] = useState<Toast[]>([]);

    const showToast = (message: string, type: "success" | "error" | "info" = "info") => {
        const id = Math.random().toString(36).substr(2, 9);
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 3000);
    };

    const fetchAppointments = async () => {
        try {
            const res = await fetch("/api/doctor/appointments");
            const data = await res.json();
            if (res.ok) {
                setAppointments(data);
            } else {
                showToast("Failed to load appointments", "error");
            }
        } catch (error) {
            console.error("Error fetching appointments:", error);
            showToast("Error loading appointments", "error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
        // Auto-refresh every 10 seconds to sync with patient changes
        const interval = setInterval(fetchAppointments, 10000);
        return () => clearInterval(interval);
    }, []);

    const handleStatusUpdate = async (id: string, newStatus: string) => {
        if (newStatus === "REJECTED") {
            setSelectedAppId(id);
            setRejectModalOpen(true);
            return;
        }

        setUpdating(id);
        await updateAppointment(id, newStatus);
    };

    const confirmRejection = async () => {
        if (!selectedAppId) return;
        setUpdating(selectedAppId);
        setRejectModalOpen(false);
        await updateAppointment(selectedAppId, "REJECTED", rejectionReason);
        setRejectionReason("");
        setSelectedAppId(null);
    };

    const updateAppointment = async (id: string, status: string, reason?: string) => {
        try {
            const res = await fetch(`/api/doctor/appointments/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status, reason }),
            });
            
            const data = await res.json();
            
            if (res.ok) {
                showToast(`Appointment ${status.toLowerCase()} successfully!`, "success");
                await fetchAppointments();
            } else {
                showToast(data.error || "Failed to update appointment", "error");
            }
        } catch (error) {
            console.error("Error updating status:", error);
            showToast("Error updating appointment", "error");
        } finally {
            setUpdating(null);
        }
    };

    // Helper to categorize appointments for the tabs
    const getFilteredApps = () => {
        if (activeTab === "Upcoming") {
            return appointments.filter(app => ["PENDING", "ACCEPTED", "CONFIRMED"].includes(app.status));
        }
        if (activeTab === "Completed") {
            return appointments.filter(app => app.status === "COMPLETED");
        }
        if (activeTab === "Cancelled") {
            return appointments.filter(app => ["REJECTED", "CANCELLED"].includes(app.status));
        }
        return [];
    };

    const filteredApps = getFilteredApps();

    if (loading) return <div className="p-20 text-center animate-pulse font-bold text-slate-400">Loading appointments...</div>;

    return (
        <div className="flex flex-col gap-8 relative">
            {/* Rejection Modal */}
            {rejectModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] p-8 w-full max-w-md shadow-2xl border border-slate-100 dark:border-slate-800 animate-in fade-in zoom-in duration-200">
                        <h3 className="text-xl font-black mb-4 text-text-main dark:text-white">Reject Appointment</h3>
                        <p className="text-sm text-slate-500 mb-6 font-medium">Please provide a reason for rejecting this appointment. The patient will be notified.</p>

                        <textarea
                            value={rejectionReason}
                            onChange={(e) => setRejectionReason(e.target.value)}
                            placeholder="Reason for rejection (e.g. Schedule conflict)..."
                            className="w-full h-32 p-4 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm font-medium mb-6 resize-none"
                        />

                        <div className="flex gap-3">
                            <button
                                onClick={() => setRejectModalOpen(false)}
                                className="flex-1 py-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 font-black text-xs uppercase tracking-widest hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={confirmRejection}
                                disabled={!rejectionReason.trim()}
                                className="flex-1 py-3 rounded-xl bg-red-500 text-white font-black text-xs uppercase tracking-widest hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-red-500/20"
                            >
                                Confirm Rejection
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Appointments</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">Manage your daily schedule and consultation requests.</p>
                </div>
            </div>

            <div className="flex gap-4 p-1.5 bg-white dark:bg-[#1a2636] border border-slate-100 dark:border-slate-800 rounded-2xl w-fit">
                {["Upcoming", "Completed", "Cancelled"].map(tab => (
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
                {filteredApps.length > 0 ? (
                    filteredApps.map((app) => (
                        <div key={app.id} className="bg-white dark:bg-[#1a2636] rounded-[2rem] p-6 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 group hover:border-primary/50 transition-all">
                            <div className="flex items-center gap-8 flex-1">
                                <div className="text-center w-24">
                                    <p className="text-sm font-black text-primary">
                                        {new Date(app.appointmentDate).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                                        {new Date(app.appointmentDate).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                                    </p>
                                </div>
                                <div className="w-px h-12 bg-slate-100 dark:bg-slate-800 hidden md:block"></div>
                                <div>
                                    <h3 className="text-lg font-black text-text-main dark:text-white">{app.patientName}</h3>
                                    <div className="flex items-center gap-3 mt-1">
                                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">ID: {app.id.substring(0, 8).toUpperCase()}</span>
                                        <span className="size-1 bg-slate-300 rounded-full"></span>
                                        <span className={`text-[10px] font-black uppercase tracking-widest ${app.status === 'PENDING' ? 'text-orange-500' : 'text-primary'}`}>
                                            {app.status}
                                        </span>
                                        <span className="size-1 bg-slate-300 rounded-full"></span>
                                        <span className="text-[10px] font-black text-primary uppercase tracking-widest">{app.appointmentType}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-3 w-full md:w-auto">
                                {app.status === "PENDING" && (
                                    <>
                                        <button
                                            onClick={() => handleStatusUpdate(app.id, "ACCEPTED")}
                                            disabled={updating === app.id}
                                            className="flex-1 md:flex-none px-6 py-3 rounded-xl bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-widest hover:bg-green-600 hover:text-white transition-all disabled:opacity-50"
                                        >
                                            {updating === app.id ? "..." : "Accept"}
                                        </button>
                                        <button
                                            onClick={() => handleStatusUpdate(app.id, "REJECTED")}
                                            disabled={updating === app.id}
                                            className="flex-1 md:flex-none px-6 py-3 rounded-xl bg-red-50 text-red-600 text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all disabled:opacity-50"
                                        >
                                            Reject
                                        </button>
                                    </>
                                )}
                                {app.status === "ACCEPTED" && (
                                    <button
                                        onClick={() => handleStatusUpdate(app.id, "COMPLETED")}
                                        disabled={updating === app.id}
                                        className="flex-1 md:flex-none px-6 py-3 rounded-xl bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest hover:bg-primary hover:text-white transition-all disabled:opacity-50"
                                    >
                                        Mark Completed
                                    </button>
                                )}
                                <button className="flex-1 md:flex-none size-12 rounded-xl border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:text-primary transition-all">
                                    <span className="material-symbols-outlined">visibility</span>
                                </button>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 bg-white dark:bg-[#1a2636] rounded-[2rem] border border-dashed border-slate-200 dark:border-slate-800">
                        <span className="material-symbols-outlined text-4xl text-slate-300 mb-4">event_busy</span>
                        <p className="text-slate-500 font-bold">No appointments found for this category.</p>
                    </div>
                )}
            </div>

            {/* Toast Notifications */}
            <div className="fixed bottom-6 right-6 z-50 space-y-3 pointer-events-none">
                {toasts.map(toast => (
                    <div
                        key={toast.id}
                        className={`pointer-events-auto px-6 py-4 rounded-xl shadow-lg text-sm font-bold animate-in fade-in slide-in-from-right duration-300 flex items-center gap-3 ${
                            toast.type === "success"
                                ? "bg-green-500 text-white"
                                : toast.type === "error"
                                ? "bg-red-500 text-white"
                                : "bg-blue-500 text-white"
                        }`}
                    >
                        <span className="material-symbols-outlined text-base">
                            {toast.type === "success" ? "check_circle" : toast.type === "error" ? "error" : "info"}
                        </span>
                        {toast.message}
                    </div>
                ))}
            </div>
        </div>
    );
}

