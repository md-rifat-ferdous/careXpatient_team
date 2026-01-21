"use client";

import Invoice from "@/components/shared/Invoice";

export default function AppointmentSuccessPage() {
    return (
        <div className="flex flex-col gap-12 py-12">
            <div className="flex flex-col items-center text-center gap-4">
                <div className="size-24 rounded-[2rem] bg-emerald-50 text-emerald-500 flex items-center justify-center shadow-xl shadow-emerald-500/10 mb-2">
                    <span className="material-symbols-outlined text-5xl">check_circle</span>
                </div>
                <h1 className="text-4xl font-black tracking-tight text-text-main dark:text-white">Booking Confirmed!</h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-lg max-w-lg">
                    Your appointment has been successfully scheduled. We&apos;ve sent a confirmation email and SMS to your registered contact.
                </p>
            </div>

            <Invoice
                invoiceNumber="INV-2023-8271"
                date="18 Jan 2026"
                patientName="Morshed Khan"
                patientPhone="+880 1711223344"
                providerName="Dr. Sarah Khan"
                providerType="Doctor"
                items={[
                    { description: "Video Consultation Fee", amount: 1500 }
                ]}
            />

            <div className="flex justify-center gap-4">
                <button className="px-8 py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-500 text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all">
                    Back to Dashboard
                </button>
                <button className="px-8 py-4 rounded-2xl bg-primary text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-600 transition-all">
                    View Appointment
                </button>
            </div>
        </div>
    );
}
