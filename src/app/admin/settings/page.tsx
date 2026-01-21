"use client";

export default function AdminSettingsPage() {
    return (
        <div className="flex flex-col gap-8 pb-20">
            <div>
                <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Global Configuration</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg font-medium italic">Control platform-wide fees, commissions, and system states.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-[#1a2636] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">toll</span>
                        Financial Settings
                    </h3>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">Platform Commission (%)</label>
                            <div className="relative">
                                <input type="number" defaultValue="15" className="w-full h-14 px-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold" />
                                <span className="absolute right-6 top-1/2 -translate-y-1/2 font-black text-slate-400">%</span>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">Flat Gateway Fee (৳)</label>
                            <div className="relative">
                                <input type="number" defaultValue="25" className="w-full h-14 px-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl text-sm font-bold" />
                                <span className="absolute left-6 top-1/2 -translate-y-1/2 font-black text-slate-400">৳</span>
                            </div>
                        </div>
                        <button className="w-full py-4 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-widest">Update Financials</button>
                    </div>
                </div>

                <div className="bg-white dark:bg-[#1a2636] p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800 shadow-sm">
                    <h3 className="text-xl font-black mb-6 flex items-center gap-3">
                        <span className="material-symbols-outlined text-emerald-500">lock</span>
                        System Controls
                    </h3>
                    <div className="space-y-4">
                        <ControlToggle label="Maintenance Mode" description="Disable public access to the platform." disabled />
                        <ControlToggle label="New Provider Signups" description="Allow doctors and labs to register." active />
                        <ControlToggle label="Auto-Verification" description="Verify doctors via PMDC API (Simulated)." />
                        <ControlToggle label="Email Notifications" description="Global enable/disable for Nodemailer." active />
                    </div>
                </div>
            </div>
        </div>
    );
}

function ControlToggle({ label, description, active, disabled }: { label: string; description: string; active?: boolean; disabled?: boolean }) {
    return (
        <div className={`flex items-center justify-between p-4 rounded-2xl border ${active ? 'bg-emerald-50/50 border-emerald-100' : 'bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800'}`}>
            <div className="flex flex-col gap-1">
                <span className={`text-[11px] font-black uppercase tracking-widest ${active ? 'text-emerald-700' : 'text-slate-500'}`}>{label}</span>
                <p className="text-[10px] font-bold text-slate-400">{description}</p>
            </div>
            <div className={`w-12 h-6 rounded-full relative transition-colors ${active ? 'bg-emerald-500' : 'bg-slate-200'}`}>
                <div className={`absolute top-1 size-4 rounded-full bg-white transition-all ${active ? 'right-1' : 'left-1'}`}></div>
            </div>
        </div>
    );
}
