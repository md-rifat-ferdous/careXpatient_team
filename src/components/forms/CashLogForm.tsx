"use client";

import { useState } from "react";

export default function CashLogForm({ onLogged }: { onLogged?: () => void }) {
    const [bookingId, setBookingId] = useState("");
    const [amount, setAmount] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Simulate API call to /api/transactions/cash-log
        setTimeout(() => {
            alert("Cash payment logged successfully. platform commission recorded.");
            setLoading(false);
            onLogged?.();
        }, 1000);
    };

    return (
        <div className="bg-white dark:bg-[#1a2636] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-xl max-w-lg w-full">
            <div className="flex items-center gap-4 mb-8">
                <div className="size-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center">
                    <span className="material-symbols-outlined text-2xl">payments</span>
                </div>
                <div>
                    <h3 className="text-xl font-black">Log Cash Payment</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Manual Transaction entry</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">Booking ID / Appointment ID</label>
                    <input
                        value={bookingId}
                        onChange={(e) => setBookingId(e.target.value)}
                        className="w-full h-14 px-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all"
                        placeholder="e.g. #APPT-1029"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">Collected Amount (৳)</label>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="w-full h-14 px-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all"
                        placeholder="e.g. 1500"
                        required
                    />
                </div>

                <div className="p-6 bg-blue-50 dark:bg-blue-900/10 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                    <div className="flex gap-4">
                        <span className="material-symbols-outlined text-primary">info</span>
                        <p className="text-[11px] font-bold text-blue-800 dark:text-blue-200 leading-relaxed">
                            By logging cash, you confirm receipt of payment. A 15% platform commission (৳{amount ? Math.round(Number(amount) * 0.15) : 0}) will be deducted from your online payout balance or marked as owed.
                        </p>
                    </div>
                </div>

                <button
                    disabled={loading}
                    className="w-full py-5 rounded-[1.5rem] bg-slate-900 dark:bg-white dark:text-slate-900 text-white text-xs font-black uppercase tracking-widest hover:scale-[0.98] transition-all disabled:opacity-50"
                >
                    {loading ? "Logging..." : "Confirm Receipt"}
                </button>
            </form>
        </div>
    );
}
