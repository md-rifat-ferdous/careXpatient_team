"use client";



interface InvoiceProps {
    invoiceNumber: string;
    date: string;
    patientName: string;
    patientPhone: string;
    providerName: string;
    providerType: "Doctor" | "Lab";
    items: { description: string; amount: number }[];
}

export default function Invoice({
    invoiceNumber,
    date,
    patientName,
    patientPhone,
    providerName,
    providerType,
    items,
}: InvoiceProps) {

    const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
    const vat = Math.round(subtotal * 0.05); // 5% VAT
    const processingFee = 25; // Flat platfrom/gateway processing fee for patient
    const finalTotal = subtotal + vat + processingFee;

    return (
        <div className="bg-white dark:bg-[#1a2636] p-8 md:p-12 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-xl max-w-3xl mx-auto overflow-hidden relative">
            {/* Aesthetic Accents */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between gap-8 mb-12 relative z-10">
                <div className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                        <div className="size-12 rounded-2xl bg-primary text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <span className="material-symbols-outlined text-3xl">local_hospital</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-black tracking-tight text-text-main dark:text-white leading-none">careXpatient</h1>
                            <p className="text-[10px] uppercase font-black text-slate-400 tracking-[0.2em] mt-1">Healthcare Invoice</p>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <p className="text-xs font-bold text-slate-500">Dhaka, Bangladesh</p>
                        <p className="text-xs font-bold text-slate-500">support@carexpatient.com</p>
                    </div>
                </div>

                <div className="text-left md:text-right">
                    <h2 className="text-4xl font-black text-slate-100 dark:text-slate-800 tracking-tighter mb-2">INVOICE</h2>
                    <p className="text-xs font-black uppercase text-slate-400 tracking-widest">#{invoiceNumber}</p>
                    <p className="text-xs font-bold text-slate-500 mt-1">{date}</p>
                </div>
            </div>

            {/* Addresses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12 py-8 border-y border-slate-50 dark:border-slate-800/50 relative z-10">
                <div>
                    <p className="text-[10px] uppercase font-black text-primary tracking-widest mb-4">Invoice To</p>
                    <h3 className="text-lg font-black text-text-main dark:text-white">{patientName}</h3>
                    <p className="text-sm font-bold text-slate-500 mt-1">{patientPhone}</p>
                </div>
                <div className="md:text-right">
                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-4">Service Provider</p>
                    <h3 className="text-lg font-black text-text-main dark:text-white">{providerName}</h3>
                    <p className="text-[10px] uppercase font-black text-primary tracking-widest mt-1">{providerType} Consultation</p>
                </div>
            </div>

            {/* Items Table */}
            <div className="mb-12 relative z-10">
                <table className="w-full">
                    <thead>
                        <tr className="text-[10px] uppercase font-black text-slate-400 tracking-widest border-b border-slate-50 dark:border-slate-800">
                            <th className="py-4 text-left">Description</th>
                            <th className="py-4 text-right">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                        {items.map((item, idx) => (
                            <tr key={idx} className="group">
                                <td className="py-5 text-sm font-bold text-text-main dark:text-white">{item.description}</td>
                                <td className="py-5 text-right font-black text-text-main dark:text-white">৳{item.amount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Totals */}
            <div className="flex flex-col items-end gap-3 relative z-10">
                <div className="w-full md:w-64 space-y-3">
                    <div className="flex justify-between items-center text-sm">
                        <span className="font-bold text-slate-500">Subtotal</span>
                        <span className="font-black text-text-main dark:text-white">৳{subtotal}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="font-bold text-slate-500">VAT (5%)</span>
                        <span className="font-black text-text-main dark:text-white">৳{vat}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="font-bold text-slate-500">Processing Fee</span>
                        <span className="font-black text-text-main dark:text-white">৳{processingFee}</span>
                    </div>
                    <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                        <span className="text-lg font-black tracking-tight">Grand Total</span>
                        <span className="text-3xl font-black text-primary">৳{finalTotal}</span>
                    </div>
                </div>
            </div>

            {/* Footer / Notes */}
            <div className="mt-16 pt-8 border-t border-slate-50 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10 text-center md:text-left">
                <div>
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">Payment Status</p>
                    <span className="px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase tracking-widest border border-emerald-100">
                        Paid Online
                    </span>
                </div>
                <div className="flex gap-4">
                    <button className="flex items-center gap-2 text-[10px] font-black uppercase text-primary tracking-widest hover:underline transition-all">
                        <span className="material-symbols-outlined text-sm">download</span>
                        Download PDF
                    </button>
                    <button className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 tracking-widest hover:text-text-main transition-all">
                        <span className="material-symbols-outlined text-sm">print</span>
                        Print
                    </button>
                </div>
            </div>

            {/* Stamp */}
            <div className="absolute bottom-20 right-1/2 translate-x-1/2 md:translate-x-0 md:right-12 opacity-10 pointer-events-none select-none">
                <div className="size-32 rounded-full border-4 border-primary flex items-center justify-center rotate-12">
                    <p className="text-primary font-black text-xl uppercase tracking-tighter">SUCCESS</p>
                </div>
            </div>
        </div>
    );
}
