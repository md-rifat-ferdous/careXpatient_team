"use client";

import { useEffect, useState } from "react";

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const res = await fetch("/api/notifications");
                const data = await res.json();
                if (res.ok) {
                    setNotifications(data);
                }
            } catch (error) {
                console.error("Error fetching notifications:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchNotifications();
    }, []);

    const getIcon = (type: string) => {
        switch (type) {
            case "APPOINTMENT_UPDATE": return "event";
            case "PAYMENT": return "payments";
            case "LAB_RESULT": return "science";
            default: return "notifications";
        }
    };

    const getColor = (type: string) => {
        switch (type) {
            case "APPOINTMENT_UPDATE": return "bg-orange-50 text-orange-500";
            case "PAYMENT": return "bg-emerald-50 text-emerald-500";
            case "LAB_RESULT": return "bg-blue-50 text-blue-500";
            default: return "bg-slate-50 text-slate-500";
        }
    };

    if (loading) return <div className="p-20 text-center animate-pulse font-bold text-slate-400">Loading notifications...</div>;

    return (
        <div className="flex flex-col gap-8 pb-20 max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Notifications</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg font-medium italic">Stay updated with your healthcare journey.</p>
                </div>
                <button className="text-[10px] font-black uppercase text-primary tracking-widest hover:underline">Mark all as read</button>
            </div>

            <div className="flex flex-col gap-4">
                {notifications.length > 0 ? (
                    notifications.map(note => (
                        <div key={note.id} className={`p-6 rounded-[2rem] border transition-all flex flex-col md:flex-row items-center gap-6 group ${!note.isRead
                            ? "bg-white dark:bg-[#1a2636] border-primary/20 shadow-xl shadow-blue-500/5"
                            : "bg-slate-50/50 dark:bg-slate-900/50 border-slate-100 dark:border-slate-800 opacity-60"
                            }`}>
                            <div className={`size-14 rounded-2xl flex items-center justify-center shrink-0 ${getColor(note.type)}`}>
                                <span className="material-symbols-outlined text-2xl">
                                    {getIcon(note.type)}
                                </span>
                            </div>

                            <div className="flex-1 text-center md:text-left">
                                <div className="flex items-center justify-center md:justify-start gap-3 mb-1">
                                    <h3 className="text-lg font-black text-text-main dark:text-white">{note.title}</h3>
                                    {!note.isRead && <div className="size-2 bg-primary rounded-full"></div>}
                                </div>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400 leading-relaxed">{note.message}</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">
                                    {new Date(note.createdAt).toLocaleString()}
                                </p>
                            </div>

                            <button className="size-10 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="material-symbols-outlined text-[20px]">delete</span>
                            </button>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-20 text-slate-400 italic font-medium">No notifications yet.</div>
                )}
            </div>
        </div>
    );
}

