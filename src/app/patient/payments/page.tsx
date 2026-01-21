"use client";

const transactions = [
    { id: "TXN-827192", date: "12 Nov 2023", provider: "Dr. Sarah Khan", amount: "1,575", method: "bKash", status: "Success" },
    { id: "TXN-129384", date: "10 Nov 2023", provider: "Popular Diagnostic", amount: "450", method: "Nagad", status: "Success" },
    { id: "TXN-992817", date: "05 Nov 2023", provider: "Dr. Ahmed Malik", amount: "1,050", method: "Rocket", status: "Success" },
    { id: "TXN-442109", date: "01 Nov 2023", provider: "Evercare Lab", amount: "1,200", method: "Card", status: "Refunded" },
];

export default function TransactionsPage() {
    return (
        <div className="flex flex-col gap-8 pb-20">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Transaction History</h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-lg">Keep track of your medical expenses and invoices.</p>
            </div>

            <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center sm:flex-row flex-col gap-4">
                    <h3 className="text-xl font-bold">Recent Payments</h3>
                    <div className="flex gap-4">
                        <button className="flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-widest hover:underline">
                            <span className="material-symbols-outlined text-sm">download</span>
                            Export CSV
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-50 dark:border-slate-800 text-[10px] uppercase font-black text-slate-400 tracking-widest">
                                <th className="px-8 py-6">Transaction ID</th>
                                <th className="px-8 py-6">Date</th>
                                <th className="px-8 py-6">Provider / Service</th>
                                <th className="px-8 py-6">Method</th>
                                <th className="px-8 py-6">Amount</th>
                                <th className="px-8 py-6">Status</th>
                                <th className="px-8 py-6">Invoice</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                            {transactions.map(t => (
                                <tr key={t.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                    <td className="px-8 py-6 text-xs font-black text-slate-400 font-mono">#{t.id}</td>
                                    <td className="px-8 py-6 text-sm font-bold text-slate-500">{t.date}</td>
                                    <td className="px-8 py-6 text-sm font-black text-text-main dark:text-white">{t.provider}</td>
                                    <td className="px-8 py-6">
                                        <span className="px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-[10px] font-bold text-slate-400">
                                            {t.method}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6 text-sm font-black text-primary">৳{t.amount}</td>
                                    <td className="px-8 py-6">
                                        <span className={`inline-flex items-center px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${t.status === 'Success' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
                                            }`}>
                                            {t.status}
                                        </span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <button className="size-10 rounded-xl bg-slate-50 dark:bg-slate-800 flex items-center justify-center text-slate-400 hover:text-primary transition-all">
                                            <span className="material-symbols-outlined text-[20px]">description</span>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
