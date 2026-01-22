"use client";

export default function VerificationsPage() {
    return (
        <div className="flex flex-col gap-8 pb-20">
            <div>
                <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Provider Verifications</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg font-medium italic">Review and approve healthcare professionals and laboratories.</p>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {[
                    { name: "Dr. Jamal Uddin", type: "Oncologist", degree: "MBBS, MD", hospital: "Dhaka Medical College", date: "Jan 18, 2026", status: "PENDING" },
                    { name: "Cure Diagnostic", type: "Full Laboratory", degree: "DGHS Certified", hospital: "Uttara, Sector 4", date: "Jan 17, 2026", status: "PENDING" },
                    { name: "Dr. Rehana Parveen", type: "Gynecologist", degree: "MBBS, FCPS", hospital: "Square Hospital", date: "Jan 15, 2026", status: "REJECTED" },
                ].map((p, idx) => (
                    <div key={idx} className="bg-white dark:bg-[#1a2636] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row items-center gap-8 group hover:border-primary/20 transition-all">
                        <div className="size-20 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400">
                            <span className="material-symbols-outlined text-4xl">person</span>
                        </div>

                        <div className="flex-1 text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-3 mb-1">
                                <h3 className="text-xl font-black">{p.name}</h3>
                                <span className={`px-3 py-1 rounded-xl text-[9px] font-black uppercase tracking-widest ${p.status === 'PENDING' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'
                                    }`}>
                                    {p.status}
                                </span>
                            </div>
                            <p className="text-sm font-bold text-slate-500">{p.type} • {p.degree}</p>
                            <div className="flex items-center justify-center md:justify-start gap-4 mt-3">
                                <div className="flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-sm text-slate-400">location_on</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{p.hospital}</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="material-symbols-outlined text-sm text-slate-400">calendar_today</span>
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{p.date}</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button className="h-12 px-6 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-widest shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all">
                                Verify Provider
                            </button>
                            <button className="h-12 px-6 rounded-xl bg-slate-50 dark:bg-slate-800 text-slate-400 text-[10px] font-black uppercase tracking-widest hover:text-red-500 transition-all border border-slate-100 dark:border-slate-700">
                                Reject
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
