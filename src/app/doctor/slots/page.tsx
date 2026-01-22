"use client";

import { useState } from "react";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const slots = ["09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM", "04:00 PM", "04:30 PM", "05:00 PM", "05:30 PM"];

export default function SlotManagementPage() {
    const [selectedDay, setSelectedDay] = useState("Mon");
    const [availableSlots, setAvailableSlots] = useState<Record<string, string[]>>({
        "Mon": ["09:00 AM", "10:00 AM", "04:30 PM"],
        "Tue": ["11:00 AM", "05:00 PM"],
    });

    const toggleSlot = (day: string, slot: string) => {
        setAvailableSlots(prev => {
            const current = prev[day] || [];
            const updated = current.includes(slot) ? current.filter(s => s !== slot) : [...current, slot];
            return { ...prev, [day]: updated };
        });
    };

    return (
        <div className="flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Slot Management</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">Configure your working hours and consultation slots for patients.</p>
                </div>
                <div className="flex gap-3">
                    <button className="bg-primary/10 text-primary border border-primary/20 px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all hover:bg-primary hover:text-white">
                        Copy from Previous Day
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Days Column */}
                <div className="lg:col-span-1 space-y-2">
                    <h3 className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-4 ml-1">Select Day</h3>
                    {days.map(day => (
                        <button
                            key={day}
                            onClick={() => setSelectedDay(day)}
                            className={`w-full flex items-center justify-between px-6 py-4 rounded-2xl font-black transition-all ${selectedDay === day
                                    ? "bg-primary text-white shadow-xl shadow-blue-500/10"
                                    : "bg-white dark:bg-[#1a2636] text-slate-500 border border-slate-100 dark:border-slate-800 hover:bg-slate-50"
                                }`}
                        >
                            {day}
                            {availableSlots[day]?.length > 0 && (
                                <span className={`text-[10px] px-2 py-0.5 rounded-md ${selectedDay === day ? "bg-white/20 text-white" : "bg-primary/10 text-primary"}`}>
                                    {availableSlots[day].length}
                                </span>
                            )}
                        </button>
                    ))}
                </div>

                {/* Slots Column */}
                <div className="lg:col-span-3">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <div className="flex items-center justify-between mb-10">
                            <h3 className="text-2xl font-black">Available Slots for <span className="text-primary">{selectedDay}</span></h3>
                            <div className="flex items-center gap-2">
                                <div className="size-3 bg-primary rounded-full"></div>
                                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Selected</span>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                            {slots.map(slot => (
                                <button
                                    key={slot}
                                    onClick={() => toggleSlot(selectedDay, slot)}
                                    className={`p-5 rounded-2xl flex flex-col items-center justify-center gap-2 border-2 transition-all ${availableSlots[selectedDay]?.includes(slot)
                                            ? "border-primary bg-primary/5 text-primary shadow-inner"
                                            : "border-slate-50 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-slate-400 hover:border-primary/30"
                                        }`}
                                >
                                    <span className="material-symbols-outlined text-xl">access_time</span>
                                    <span className="text-xs font-black uppercase tracking-tight">{slot}</span>
                                </button>
                            ))}
                        </div>

                        <div className="mt-12 pt-10 border-t border-slate-50 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="size-12 rounded-2xl bg-orange-50 dark:bg-orange-950/20 text-orange-500 flex items-center justify-center">
                                    <span className="material-symbols-outlined">lightbulb</span>
                                </div>
                                <p className="text-xs font-bold text-slate-400 italic max-w-xs">
                                    Patients prefer morning slots between 9:00 AM and 11:00 AM.
                                </p>
                            </div>
                            <button className="bg-primary hover:bg-blue-600 text-white px-10 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]">
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
