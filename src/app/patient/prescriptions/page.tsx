"use client";

import { useState, useEffect } from "react";

interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

interface Prescription {
  id: string;
  doctor: string;
  specialty: string;
  medicines: Medicine[];
  instructions: string;
  date: string;
  status: string;
  verified: boolean;
  symptoms: string;
}

export default function PrescriptionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/patient/prescriptions");
      const data = await res.json();

      if (res.ok) {
        setPrescriptions(data.prescriptions || []);
      } else {
        console.error("Error fetching prescriptions:", data.error);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredPrescriptions = prescriptions.filter(
    (p) =>
      p.doctor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.specialty?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.medicines.some((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase()))
  );

    return (
        <div className="flex flex-col gap-8">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Prescriptions</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">
                        Digital archive of your medical prescriptions. Search by doctor, symptom, or date to find what you need.
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="hidden md:flex items-center gap-2 bg-white dark:bg-[#1a2636] border border-slate-200 dark:border-slate-800 px-5 py-3 rounded-2xl text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-sm">
                        <span className="material-symbols-outlined text-[20px]">calendar_today</span>
                        Filter by Date
                    </button>
                    <button className="flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-6 py-3 rounded-2xl text-sm font-bold transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]">
                        <span className="material-symbols-outlined text-[20px]">add</span>
                        Add External
                    </button>
                </div>
            </div>

            {/* Search Bar */}
            <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                    <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                </div>
                <input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="block w-full pl-16 pr-6 py-5 rounded-[1.5rem] border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#1a2636] text-text-main dark:text-white placeholder:text-slate-400 focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all outline-none shadow-sm text-lg"
                    placeholder="Search by diagnosis or doctor name..."
                    type="text"
                />
                <div className="absolute inset-y-0 right-0 pr-6 flex items-center">
                    <span className="text-[10px] font-black tracking-tight text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 rounded-lg">CTRL + K</span>
                </div>
            </div>

            {/* Prescriptions List */}
            <div className="flex flex-col gap-4">
                {loading ? (
                    <div className="text-center py-20 bg-white dark:bg-[#1a2636] rounded-[2rem] border border-dashed border-slate-200 dark:border-slate-800">
                        <span className="material-symbols-outlined text-4xl text-slate-300 mb-4 block animate-spin">
                            hourglass_empty
                        </span>
                        <p className="text-slate-500 font-bold">Loading prescriptions...</p>
                    </div>
                ) : filteredPrescriptions.length > 0 ? (
                    filteredPrescriptions.map((p) => (
                        <PrescriptionCard key={p.id} prescription={p} />
                    ))
                ) : (
                    <div className="text-center py-20 bg-white dark:bg-[#1a2636] rounded-[2rem] border border-dashed border-slate-200 dark:border-slate-800">
                        <span className="material-symbols-outlined text-4xl text-slate-300 mb-4 block">
                            search_off
                        </span>
                        <p className="text-slate-500 font-bold">
                            {prescriptions.length === 0
                                ? "No prescriptions found"
                                : "No prescriptions matching your search."}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function PrescriptionCard({ prescription: p }: { prescription: Prescription }) {
    const [expanded, setExpanded] = useState(false);

    const dateObj = new Date(p.date);
    const day = dateObj.getDate();
    const month = dateObj.toLocaleString("default", { month: "short" });
    const year = dateObj.getFullYear();

    return (
        <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] border border-slate-100 dark:border-slate-800 p-6 flex flex-col md:flex-row gap-6 items-start md:items-center shadow-sm hover:border-primary/50 hover:shadow-xl hover:shadow-blue-500/5 transition-all group cursor-pointer relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-primary opacity-0 group-hover:opacity-100 transition-opacity"></div>

            {/* Date block */}
            <div className={`flex flex-row md:flex-col items-center justify-center gap-3 md:gap-0 p-4 rounded-2xl w-full md:w-24 shrink-0 border transition-colors ${p.status === "Active"
                ? "bg-blue-50 border-blue-100 text-primary dark:bg-blue-900/20 dark:border-transparent dark:text-blue-400"
                : "bg-slate-50 border-slate-100 text-slate-400 dark:bg-slate-800/50 dark:border-transparent"
                }`}>
                <span className="text-2xl md:text-3xl font-black leading-none tracking-tighter">{day}</span>
                <span className="text-[10px] font-black uppercase tracking-widest">{month}</span>
                <span className="text-[10px] font-bold md:mt-1 opacity-70">{year}</span>
            </div>

            <div className="flex-1 min-w-0 flex flex-col gap-3 w-full">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div>
                        <div className="flex items-center gap-2">
                            <h3 className="text-xl font-black text-text-main dark:text-white truncate">{p.doctor}</h3>
                            {p.verified && <span className="material-symbols-outlined text-primary text-lg">verified</span>}
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-bold mt-0.5 truncate">{p.specialty || "General Physician"}</p>
                    </div>
                    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${p.status === "Active"
                        ? "bg-green-100/50 text-green-700 dark:bg-green-900/40 dark:text-green-300"
                        : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                        }`}>
                        <span className={`size-1.5 rounded-full mr-2 ${p.status === "Active" ? "bg-green-500" : "bg-slate-400"}`}></span>
                        {p.status}
                    </span>
                </div>

                {p.symptoms && (
                    <div className="px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 text-xs font-bold text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800/50">
                        <span className="material-symbols-outlined text-[14px] mr-1.5 align-text-bottom">diagnosis</span>
                        {p.symptoms}
                    </div>
                )}

                {/* Medicines preview or expanded view */}
                <div className="flex flex-wrap gap-2">
                    {p.medicines.slice(0, expanded ? p.medicines.length : 2).map((med, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 text-xs font-bold text-slate-600 dark:text-slate-400 border border-slate-100 dark:border-slate-800/50">
                            <span className="material-symbols-outlined text-[14px]">medication</span>
                            <span>{med.name}</span>
                            <span className="text-slate-400">({med.dosage})</span>
                        </div>
                    ))}
                    {!expanded && p.medicines.length > 2 && (
                        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900/50 text-xs font-bold text-primary border border-slate-100 dark:border-slate-800/50">
                            +{p.medicines.length - 2} more
                        </div>
                    )}
                </div>

                {expanded && p.instructions && (
                    <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-900/40">
                        <p className="text-xs font-bold text-blue-700 dark:text-blue-400 mb-1">Instructions</p>
                        <p className="text-sm text-slate-700 dark:text-slate-300">{p.instructions}</p>
                    </div>
                )}
            </div>

            <div className="w-full md:w-auto flex gap-2 shrink-0">
                <button 
                    onClick={() => setExpanded(!expanded)}
                    className="flex-1 md:flex-none flex items-center justify-center gap-3 bg-primary/10 hover:bg-primary text-primary hover:text-white px-6 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-sm">
                    <span className="material-symbols-outlined text-[20px]">
                        {expanded ? "unfold_less" : "expand_more"}
                    </span>
                    {expanded ? "Show Less" : "View Details"}
                </button>
            </div>
        </div>
    );
}
