"use client";

import { useState, useEffect } from "react";

interface Transaction {
    id: string;
    amount: number;
    platformCommission: number;
    gatewayFee: number;
    netPayout: number;
    status: string;
    type: string;
    createdAt: Date;
    patientName?: string;
}

interface EarningsData {
    todayEarnings: number;
    pendingBalance: number;
    totalEarnings: number;
    transactions: Transaction[];
}

export default function EarningsPage() {
    const [earnings, setEarnings] = useState<EarningsData | null>(null);
    const [loading, setLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState<string>("ALL");
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchEarnings = async () => {
            try {
                const res = await fetch("/api/doctor/earnings");
                if (!res.ok) {
                    const errorData = await res.json();
                    throw new Error(errorData.error || "Failed to fetch earnings");
                }
                const data: EarningsData = await res.json();
                console.log("Earnings data:", data); // Debug log
                // Ensure all numeric fields are proper numbers
                const normalizedData: EarningsData = {
                    todayEarnings: Number(data.todayEarnings) || 0,
                    pendingBalance: Number(data.pendingBalance) || 0,
                    totalEarnings: Number(data.totalEarnings) || 0,
                    transactions: data.transactions.map(t => ({
                        ...t,
                        amount: Number(t.amount) || 0,
                        platformCommission: Number(t.platformCommission) || 0,
                        gatewayFee: Number(t.gatewayFee) || 0,
                        netPayout: Number(t.netPayout) || 0,
                    })),
                };
                setEarnings(normalizedData);
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : "Unknown error";
                console.error("Error fetching earnings:", errorMessage);
                setError(errorMessage);
            } finally {
                setLoading(false);
            }
        };
        fetchEarnings();
    }, []);

    if (loading) return <div className="p-20 text-center animate-pulse">Loading earnings...</div>;
    if (error) return <div className="p-20 text-center text-red-500">Error: {error}</div>;
    if (!earnings) return <div className="p-20 text-center text-red-500">Failed to load earnings data.</div>;

    const filteredTransactions = filterStatus === "ALL" 
        ? earnings.transactions 
        : earnings.transactions.filter(t => t.status === filterStatus);

    const totalAmount = filteredTransactions.reduce((sum, t) => sum + t.netPayout, 0);

    return (
        <div className="flex flex-col gap-8">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">
                    Earnings & Payouts
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
                    Track your consultation fees and earnings
                </p>
            </div>

            {/* Earnings Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Today's Earnings */}
                <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/20 p-8 rounded-[2rem] border border-emerald-200 dark:border-emerald-800 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <span className="text-[10px] uppercase font-black text-emerald-600 dark:text-emerald-400 tracking-widest">Today&apos;s Earnings</span>
                            <h3 className="text-3xl font-black text-emerald-700 dark:text-emerald-300 mt-2">৳{earnings.todayEarnings.toFixed(2)}</h3>
                        </div>
                        <div className="size-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined">today</span>
                        </div>
                    </div>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">From today&apos;s confirmed appointments</p>
                </div>

                {/* Pending Balance */}
                <div className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-800/20 p-8 rounded-[2rem] border border-amber-200 dark:border-amber-800 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <span className="text-[10px] uppercase font-black text-amber-600 dark:text-amber-400 tracking-widest">Pending Balance</span>
                            <h3 className="text-3xl font-black text-amber-700 dark:text-amber-300 mt-2">৳{earnings.pendingBalance.toFixed(2)}</h3>
                        </div>
                        <div className="size-14 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined">hourglass_bottom</span>
                        </div>
                    </div>
                    <p className="text-xs text-amber-600 dark:text-amber-400 font-medium">Ready for batch payout processing</p>
                </div>

                {/* Total Earnings */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/20 p-8 rounded-[2rem] border border-blue-200 dark:border-blue-800 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                        <div>
                            <span className="text-[10px] uppercase font-black text-blue-600 dark:text-blue-400 tracking-widest">Total Earnings</span>
                            <h3 className="text-3xl font-black text-blue-700 dark:text-blue-300 mt-2">৳{earnings.totalEarnings.toFixed(2)}</h3>
                        </div>
                        <div className="size-14 rounded-2xl bg-blue-500 text-white flex items-center justify-center shadow-lg">
                            <span className="material-symbols-outlined">trending_up</span>
                        </div>
                    </div>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">All-time cumulative earnings</p>
                </div>
            </div>

            {/* Financial Breakdown */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Fee Breakdown Info */}
                <div className="bg-white dark:bg-[#1a2636] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <h3 className="text-lg font-black text-text-main dark:text-white mb-6">Fee Structure</h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
                            <div>
                                <p className="font-bold text-slate-700 dark:text-slate-300">Consultation Fee</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Amount paid by patient</p>
                            </div>
                            <span className="text-lg font-black text-primary">100%</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 rounded-xl">
                            <div>
                                <p className="font-bold text-red-700 dark:text-red-400">Platform Commission</p>
                                <p className="text-xs text-red-600 dark:text-red-400">CareX platform charge</p>
                            </div>
                            <span className="text-lg font-black text-red-600 dark:text-red-400">-15%</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-orange-50 dark:bg-orange-900/20 rounded-xl">
                            <div>
                                <p className="font-bold text-orange-700 dark:text-orange-400">Gateway Fee</p>
                                <p className="text-xs text-orange-600 dark:text-orange-400">Payment processor charge (SSLCommerz)</p>
                            </div>
                            <span className="text-lg font-black text-orange-600 dark:text-orange-400">-2.5%</span>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <div>
                                <p className="font-bold text-emerald-700 dark:text-emerald-400">Your Net Payout</p>
                                <p className="text-xs text-emerald-600 dark:text-emerald-400">Amount you receive</p>
                            </div>
                            <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">82.5%</span>
                        </div>
                    </div>
                </div>

                {/* Payout Information */}
                <div className="bg-white dark:bg-[#1a2636] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <h3 className="text-lg font-black text-text-main dark:text-white mb-6">Payout Information</h3>
                    <div className="space-y-4">
                        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-200 dark:border-blue-800">
                            <p className="text-sm font-bold text-blue-900 dark:text-blue-300 mb-2">How Payouts Work</p>
                            <ol className="text-xs text-blue-800 dark:text-blue-400 space-y-2 list-decimal list-inside">
                                <li>Earnings accumulate in your pending balance after payment confirmation</li>
                                <li>Payouts are processed in batches weekly</li>
                                <li>Funds are transferred to your registered payment method</li>
                                <li>Payment methods: bKash, Nagad, or Bank Transfer</li>
                            </ol>
                        </div>
                        <div className="p-4 bg-slate-50 dark:bg-slate-900/50 rounded-xl">
                            <p className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Minimum Payout</p>
                            <p className="text-xs text-slate-600 dark:text-slate-400">৳500 minimum balance required for payout processing</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Transactions Table */}
            <div className="bg-white dark:bg-[#1a2636] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
                    <div>
                        <h3 className="text-lg font-black text-text-main dark:text-white">Transaction History</h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">All your consultation transactions</p>
                    </div>
                    <div className="flex gap-3 mt-4 md:mt-0">
                        {["ALL", "PAID", "PENDING", "REFUNDED"].map(status => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`px-4 py-2 rounded-lg text-xs font-black uppercase transition-all ${
                                    filterStatus === status
                                        ? "bg-primary text-white"
                                        : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                                }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                {filteredTransactions.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-slate-200 dark:border-slate-700">
                                    <th className="text-left py-4 px-4 font-black text-slate-600 dark:text-slate-400">Date</th>
                                    <th className="text-left py-4 px-4 font-black text-slate-600 dark:text-slate-400">Type</th>
                                    <th className="text-right py-4 px-4 font-black text-slate-600 dark:text-slate-400">Amount</th>
                                    <th className="text-right py-4 px-4 font-black text-slate-600 dark:text-slate-400">Commission</th>
                                    <th className="text-right py-4 px-4 font-black text-slate-600 dark:text-slate-400">Gateway Fee</th>
                                    <th className="text-right py-4 px-4 font-black text-slate-600 dark:text-slate-400">Net Payout</th>
                                    <th className="text-center py-4 px-4 font-black text-slate-600 dark:text-slate-400">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredTransactions.map((transaction) => (
                                    <tr key={transaction.id} className="border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                                        <td className="py-4 px-4 text-slate-700 dark:text-slate-300">
                                            {new Date(transaction.createdAt).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric'
                                            })}
                                        </td>
                                        <td className="py-4 px-4 text-slate-700 dark:text-slate-300">
                                            <span className="px-3 py-1 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold">
                                                {transaction.type}
                                            </span>
                                        </td>
                                        <td className="py-4 px-4 text-right font-bold text-slate-900 dark:text-white">৳{transaction.amount.toFixed(2)}</td>
                                        <td className="py-4 px-4 text-right text-red-600 dark:text-red-400">-৳{transaction.platformCommission.toFixed(2)}</td>
                                        <td className="py-4 px-4 text-right text-orange-600 dark:text-orange-400">-৳{transaction.gatewayFee.toFixed(2)}</td>
                                        <td className="py-4 px-4 text-right font-black text-emerald-600 dark:text-emerald-400">৳{transaction.netPayout.toFixed(2)}</td>
                                        <td className="py-4 px-4 text-center">
                                            <span className={`px-3 py-1 rounded-lg text-xs font-black ${
                                                transaction.status === "PAID"
                                                    ? "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400"
                                                    : transaction.status === "PENDING"
                                                    ? "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400"
                                                    : "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400"
                                            }`}>
                                                {transaction.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-700 flex justify-between items-center">
                            <p className="text-sm font-bold text-slate-600 dark:text-slate-400">
                                Total from {filterStatus === "ALL" ? "all transactions" : filterStatus.toLowerCase()}:
                            </p>
                            <p className="text-2xl font-black text-emerald-600 dark:text-emerald-400">৳{totalAmount.toFixed(2)}</p>
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-12">
                        <span className="material-symbols-outlined text-4xl text-slate-300 dark:text-slate-600 block mb-4">receipt_long</span>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">No transactions found for this filter</p>
                    </div>
                )}
            </div>
        </div>
    );
}
