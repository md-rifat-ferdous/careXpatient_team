"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

interface Appointment {
    id: string;
    doctorId: string;
    doctorName: string;
    appointmentDate: string;
    appointmentType: string;
    symptoms: string;
    status: string;
    reason: string | null;
    createdAt: string;
}

export default function AppointmentsPage() {
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("Upcoming");

    const fetchAppointments = async () => {
        try {
            const res = await fetch("/api/patient/appointments");
            const data = await res.json();
            if (res.ok) {
                setAppointments(data);
            }
        } catch (error) {
            console.error("Error fetching appointments:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAppointments();
        // Auto-refresh every 10 seconds
        const interval = setInterval(fetchAppointments, 10000);
        return () => clearInterval(interval);
    }, []);

    const getFilteredApps = () => {
        const now = new Date();
        if (activeTab === "Upcoming") {
            return appointments.filter(app => 
                new Date(app.appointmentDate) > now &&
                ["PENDING", "ACCEPTED", "CONFIRMED"].includes(app.status)
            );
        }
        if (activeTab === "Completed") {
            return appointments.filter(app => app.status === "COMPLETED");
        }
        if (activeTab === "Cancelled") {
            return appointments.filter(app => ["REJECTED", "CANCELLED"].includes(app.status));
        }
        if (activeTab === "History") {
            return appointments.filter(app =>
                new Date(app.appointmentDate) < now
            );
        }
        return [];
    };

    const filteredApps = getFilteredApps();

    const getStatusColor = (status: string) => {
        switch (status) {
            case "PENDING": return "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-200";
            case "ACCEPTED": return "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200";
            case "CONFIRMED": return "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-200";
            case "COMPLETED": return "bg-slate-50 dark:bg-slate-900/20 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200";
            case "REJECTED": return "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200";
            case "CANCELLED": return "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200";
            default: return "bg-slate-50 dark:bg-slate-900/20 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200";
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case "PENDING": return "schedule";
            case "ACCEPTED": return "check_circle";
            case "CONFIRMED": return "verified";
            case "COMPLETED": return "done_all";
            case "REJECTED": return "cancel";
            case "CANCELLED": return "close";
            default: return "info";
        }
    };

    if (loading) {
        return (
            <div className="p-20 text-center animate-pulse font-bold text-slate-400">
                Loading appointments...
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Appointments</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">
                        Manage your scheduled consultations and view booking history.
                    </p>
                </div>
                <Link
                    href="/patient/doctors"
                    className="inline-flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-xl text-sm font-black uppercase tracking-widest transition-all"
                >
                    <span className="material-symbols-outlined text-lg">add</span>
                    Book Appointment
                </Link>
            </div>

            {appointments.length === 0 ? (
                <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] p-12 border border-slate-100 dark:border-slate-800 shadow-sm text-center">
                    <div className="size-20 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-300 mx-auto mb-6">
                        <span className="material-symbols-outlined text-5xl">event_busy</span>
                    </div>
                    <h3 className="text-2xl font-black mb-4">No Appointments Yet</h3>
                    <p className="text-slate-500 max-w-sm mx-auto mb-10 font-medium">
                        You haven&apos;t booked any appointments yet. Connect with a specialist to get started with your healthcare journey.
                    </p>
                    <Link
                        href="/patient/doctors"
                        className="inline-block bg-primary hover:bg-blue-600 text-white px-10 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-500/20"
                    >
                        Search for Doctors
                    </Link>
                </div>
            ) : (
                <div className="space-y-6">
                    {/* Tabs */}
                    <div className="flex gap-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
                        {["Upcoming", "Completed", "Cancelled", "History"].map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-3 text-sm font-black whitespace-nowrap transition-all border-b-2 ${
                                    activeTab === tab
                                        ? "border-primary text-primary"
                                        : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-300"
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </div>

                    {/* Appointments List */}
                    {filteredApps.length === 0 ? (
                        <div className="text-center py-12">
                            <div className="size-16 rounded-full bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-300 mx-auto mb-4">
                                <span className="material-symbols-outlined text-3xl">inbox</span>
                            </div>
                            <p className="text-slate-500 dark:text-slate-400 font-medium">No {activeTab.toLowerCase()} appointments</p>
                        </div>
                    ) : (
                        <div className="grid gap-4">
                            {filteredApps.map(appointment => (
                                <div
                                    key={appointment.id}
                                    className="bg-white dark:bg-[#1a2636] rounded-2xl p-6 border border-slate-100 dark:border-slate-800 hover:shadow-lg transition-all"
                                >
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-lg font-black text-text-main dark:text-white">
                                                    {appointment.doctorName}
                                                </h3>
                                                <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border text-xs font-bold ${getStatusColor(appointment.status)}`}>
                                                    <span className="material-symbols-outlined text-sm">{getStatusIcon(appointment.status)}</span>
                                                    {appointment.status}
                                                </span>
                                            </div>
                                            <div className="space-y-1 text-sm text-slate-600 dark:text-slate-400">
                                                <div className="flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-base">schedule</span>
                                                    {new Date(appointment.appointmentDate).toLocaleString()}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="material-symbols-outlined text-base">videocam</span>
                                                    {appointment.appointmentType}
                                                </div>
                                                {appointment.symptoms && (
                                                    <div className="flex items-start gap-2">
                                                        <span className="material-symbols-outlined text-base">symptoms</span>
                                                        <span className="line-clamp-2">{appointment.symptoms}</span>
                                                    </div>
                                                )}
                                                {appointment.reason && appointment.status === "REJECTED" && (
                                                    <div className="flex items-start gap-2 mt-3 p-3 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                                                        <span className="material-symbols-outlined text-base text-red-600 dark:text-red-400">info</span>
                                                        <span className="text-red-800 dark:text-red-200 text-xs">{appointment.reason}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                        <div className="flex gap-2 pt-4 md:pt-0">
                                            {appointment.status === "CONFIRMED" && (
                                                <button className="px-6 py-3 bg-primary hover:bg-blue-600 text-white rounded-xl font-bold text-sm transition-all">
                                                    Join Call
                                                </button>
                                            )}
                                            <button className="px-6 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-bold text-sm transition-all">
                                                Details
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
