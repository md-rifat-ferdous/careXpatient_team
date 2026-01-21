"use client";

import { useSession } from "next-auth/react";

export default function ProfilePage() {
    const { data: session } = useSession();

    return (
        <div className="flex flex-col gap-8 max-w-4xl">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Account Settings</h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">Manage your personal information, security, and preferences.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Navigation Sidebar (Local to Page) */}
                <div className="md:col-span-1 space-y-2">
                    <button className="w-full flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-bold transition-all">
                        <span className="material-symbols-outlined text-[20px]">person</span>
                        Basic Profile
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-bold transition-all">
                        <span className="material-symbols-outlined text-[20px]">security</span>
                        Security
                    </button>
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-bold transition-all">
                        <span className="material-symbols-outlined text-[20px]">notifications_active</span>
                        Notifications
                    </button>
                </div>

                {/* Content Area */}
                <div className="md:col-span-2 space-y-8">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm relative overflow-hidden">
                        <div className="flex flex-col gap-6">
                            <div className="flex items-center gap-6">
                                <div className="size-24 rounded-[2rem] border-4 border-slate-50 dark:border-slate-800 shadow-xl overflow-hidden group relative cursor-pointer">
                                    <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100" alt="Avatar" className="size-full object-cover group-hover:scale-110 transition-transform" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                        <span className="material-symbols-outlined text-white">photo_camera</span>
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xl font-black">{session?.user?.name}</h4>
                                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-1">Patient #{session?.user?.id?.slice(-6).toUpperCase()}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">Full Name</label>
                                    <input type="text" defaultValue={session?.user?.name || ""} className="w-full h-14 px-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border-transparent focus:border-primary focus:ring-primary font-bold text-sm transition-all" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">Email Address</label>
                                    <input type="email" defaultValue={session?.user?.email || ""} className="w-full h-14 px-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border-transparent focus:border-primary focus:ring-primary font-bold text-sm transition-all cursor-not-allowed opacity-70" disabled />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">Blood Group</label>
                                    <select className="w-full h-14 px-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border-transparent focus:border-primary focus:ring-primary font-bold text-sm transition-all">
                                        <option>A+</option>
                                        <option>B+</option>
                                        <option>O+</option>
                                        <option>AB+</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] uppercase font-black text-slate-400 tracking-widest ml-1">Gender</label>
                                    <div className="flex gap-2">
                                        <button className="flex-1 h-12 rounded-xl bg-primary text-white text-xs font-bold transition-all">Male</button>
                                        <button className="flex-1 h-12 rounded-xl border-2 border-slate-50 dark:border-slate-800 text-xs font-bold transition-all">Female</button>
                                    </div>
                                </div>
                            </div>

                            <div className="pt-6 border-t border-slate-50 dark:border-slate-800 flex justify-end">
                                <button className="bg-primary hover:bg-blue-600 text-white px-10 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]">
                                    Save Changes
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
