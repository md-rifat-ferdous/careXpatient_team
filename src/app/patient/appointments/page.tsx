"use client";

import Link from "next/link";

export default function AppointmentsPage() {
    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Appointments</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">
                        Manage your scheduled consultations and view booking history.
                    </p>
                </div>
            </div>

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
        </div>
    );
}
