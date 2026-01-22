"use client";

export default function GlobalLedgerPage() {
    return (
        <div className="flex flex-col gap-8 pb-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Global Ledger</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg font-medium italic">Comprehensive audit log of all financial activities across the platform.</p>
                </div>
                <div className="flex gap-2">
                    <input type="text" placeholder="Search Tran ID..." className="h-11 px-4 bg-white dark:bg-[#1a2636] border border-slate-100 dark:border-slate-800 rounded-xl text-xs font-bold" />
                    <button className="h-11 px-6 bg-slate-900 dark:bg-white dark:text-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:scale-95 transition-all">Filter</button>
                </div>
            </div>

            <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-0 border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-[10px] uppercase font-black text-slate-400 tracking-widest border-b border-slate-50 dark:border-slate-800">
                                <th className="px-8 py-6">Date</th>
                                <th className="px-8 py-6">Transaction ID</th>
                                <th className="px-8 py-6">Type</th>
                                <th className="px-8 py-6">Flow</th>
                                <th className="px-8 py-6">Gross</th>
                                <th className="px-8 py-6">Comm.</th>
                                <th className="px-8 py-6">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                            {[
                                { date: "18 Jan, 10:24 AM", id: "TXN-82711", type: "Appointment", p1: "Morshed Khan", p2: "Dr. Sarah", amount: "1500", comm: "225", status: "PAID", method: "Online" },
                                { date: "18 Jan, 09:15 AM", id: "TXN-82710", type: "Lab Test", p1: "Rahim Ali", p2: "Popular Lab", amount: "800", comm: "120", status: "PAID", method: "Cash" },
                                { date: "17 Jan, 04:30 PM", id: "TXN-82699", type: "Withdrawal", p1: "Admin", p2: "Dr. Sarah", amount: "5200", comm: "0", status: "COMPLETED", method: "bKash" },
                            ].map((row, idx) => (
                                <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors group">
                                    <td className="px-8 py-6 text-xs font-bold text-slate-500 whitespace-nowrap">{row.date}</td>
                                    <td className="px-8 py-6">
                                        <span className="text-xs font-black tracking-tight text-text-main dark:text-white uppercase">#{row.id}</span>
                                        <p className="text-[9px] font-black text-primary uppercase mt-1">{row.method}</p>
                                    </td>
                                    <td className="px-8 py-6 whitespace-nowrap">
                                        <span className="px-3 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[9px] font-black uppercase tracking-widest">{row.type}</span>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[11px] font-black text-text-main dark:text-white">{row.p1}</span>
                                            <span className="material-symbols-outlined text-xs text-slate-300">double_arrow</span>
                                            <span className="text-[11px] font-black text-text-main dark:text-white">{row.p2}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-sm font-black whitespace-nowrap">৳{row.amount}</td>
                                    <td className="px-8 py-6 text-sm font-black text-primary whitespace-nowrap">৳{row.comm}</td>
                                    <td className="px-8 py-6 whitespace-nowrap">
                                        <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${row.status === 'PAID' || row.status === 'COMPLETED' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-600 border-red-100'
                                            }`}>
                                            {row.status}
                                        </span>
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
