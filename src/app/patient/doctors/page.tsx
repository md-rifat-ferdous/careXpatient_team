"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function FindDoctorsPage() {
    const [doctors, setDoctors] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);
    const [availability, setAvailability] = useState<string | null>(null);
    const [maxFee, setMaxFee] = useState(5000);

    useEffect(() => {
        const fetchDoctors = async () => {
            try {
                const res = await fetch("/api/doctors");
                const data = await res.json();
                if (res.ok && Array.isArray(data)) {
                    setDoctors(data);
                } else {
                    console.error("Failed to fetch doctors or invalid data:", data);
                    setDoctors([]);
                }
            } catch (error) {
                console.error("Error fetching doctors:", error);
                setDoctors([]);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctors();
    }, []);

    const filteredDoctors = Array.isArray(doctors) ? doctors.filter(d => {
        const matchesSearch = d.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
            d.specialty?.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesSpecialty = selectedSpecialties.length === 0 || selectedSpecialties.includes(d.specialty || "");
        const matchesAvailability = !availability || d.available === availability;
        const matchesFee = parseInt(d.fee || "0") <= maxFee;

        return matchesSearch && matchesSpecialty && matchesAvailability && matchesFee;
    }) : [];

    const toggleSpecialty = (s: string) => {
        setSelectedSpecialties(prev =>
            prev.includes(s) ? prev.filter(item => item !== s) : [...prev, s]
        );
    };

    return (
        <div className="flex flex-col gap-8">
            {/* Search Header */}
            <div className="bg-gradient-to-br from-primary to-blue-700 rounded-[2.5rem] p-10 lg:p-16 text-white shadow-2xl shadow-blue-500/20 relative overflow-hidden">
                <div className="absolute right-[-5%] top-[-10%] size-64 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute left-[-5%] bottom-[-10%] size-64 bg-blue-400/10 rounded-full blur-3xl"></div>

                <div className="relative z-10 max-w-3xl mx-auto text-center">
                    <h1 className="text-4xl lg:text-5xl font-black tracking-tight mb-6 leading-tight">
                        Find the Best <span className="text-blue-200">Specialists</span> In Your City
                    </h1>
                    <p className="text-blue-100 text-lg mb-10 font-medium">
                        Book appointments with verified doctors across 35+ specialties and get the care you deserve.
                    </p>

                    <div className="bg-white p-3 rounded-[1.5rem] shadow-xl flex flex-col md:flex-row gap-3">
                        <div className="flex-1 flex items-center px-4 py-3 bg-slate-50 rounded-xl">
                            <span className="material-symbols-outlined text-slate-400 mr-2">search</span>
                            <input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm text-slate-900 placeholder:text-slate-400 font-bold outline-none"
                                placeholder="Doctor name or specialty..."
                                type="text"
                            />
                        </div>
                        <div className="hidden md:block w-px bg-slate-200 my-2"></div>
                        <div className="flex-1 flex items-center px-4 py-3 bg-slate-50 rounded-xl">
                            <span className="material-symbols-outlined text-slate-400 mr-2">location_on</span>
                            <input
                                className="w-full bg-transparent border-none focus:ring-0 p-0 text-sm text-slate-900 placeholder:text-slate-400 font-bold outline-none"
                                placeholder="Dhanmondi, Dhaka..."
                                type="text"
                            />
                        </div>
                        <button className="h-14 px-10 rounded-xl bg-primary hover:bg-blue-600 text-white font-black text-sm transition-all shadow-lg shadow-blue-500/20 active:scale-95">
                            Search Now
                        </button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Filters Sidebar */}
                <div className="lg:col-span-1 border-r border-slate-100 dark:border-slate-800 pr-8 hidden lg:block">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold">Filters</h3>
                        <button
                            onClick={() => {
                                setSelectedSpecialties([]);
                                setAvailability(null);
                                setMaxFee(5000);
                                setSearchQuery("");
                            }}
                            className="text-[10px] font-black uppercase text-primary tracking-widest hover:underline"
                        >
                            Reset
                        </button>
                    </div>

                    <div className="space-y-8">
                        <FilterSection title="Availability">
                            <FilterCheckbox
                                label="Available Today"
                                checked={availability === "Today"}
                                onChange={() => setAvailability(availability === "Today" ? null : "Today")}
                            />
                            <FilterCheckbox
                                label="Available Tomorrow"
                                checked={availability === "Tomorrow"}
                                onChange={() => setAvailability(availability === "Tomorrow" ? null : "Tomorrow")}
                            />
                        </FilterSection>

                        <FilterSection title="Specialty">
                            {["Cardiologist", "General Physician", "Dermatologist"].map(s => (
                                <FilterCheckbox
                                    key={s}
                                    label={s}
                                    checked={selectedSpecialties.includes(s)}
                                    onChange={() => toggleSpecialty(s)}
                                />
                            ))}
                        </FilterSection>

                        <FilterSection title="Consultation Fee">
                            <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-4 tracking-widest uppercase">
                                <span>৳500</span>
                                <span>৳{maxFee}</span>
                            </div>
                            <input
                                type="range"
                                min="500"
                                max="5000"
                                step="100"
                                value={maxFee}
                                onChange={(e) => setMaxFee(parseInt(e.target.value))}
                                className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary"
                            />
                        </FilterSection>
                    </div>
                </div>

                {/* Doctor Results */}
                <div className="lg:col-span-3">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-xl font-bold">{filteredDoctors.length} Doctors found</h2>
                        <select className="bg-transparent border-none text-sm font-bold text-slate-500 focus:ring-0 cursor-pointer">
                            <option>Sort by: Recommended</option>
                            <option>Price: Low to High</option>
                            <option>Price: High to Low</option>
                            <option>Top Rated</option>
                        </select>
                    </div>

                    <div className="flex flex-col gap-6">
                        {loading ? (
                            <div className="flex flex-col gap-6 animate-pulse">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="h-48 bg-slate-100 dark:bg-slate-800 rounded-[2.5rem]"></div>
                                ))}
                            </div>
                        ) : filteredDoctors.length > 0 ? (
                            filteredDoctors.map(doctor => (
                                <DoctorCard key={doctor.id} doctor={doctor} />
                            ))
                        ) : (
                            <div className="text-center py-20 bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] border border-dashed border-slate-200 dark:border-slate-800">
                                <span className="material-symbols-outlined text-6xl text-slate-300 mb-4">search_off</span>
                                <h3 className="text-xl font-bold text-slate-500">No doctors found</h3>
                                <p className="text-sm text-slate-400 mt-1 italic">Try adjusting your filters or search query.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function DoctorCard({ doctor }: { doctor: any }) {
    return (
        <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-6 lg:p-8 border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-2xl hover:shadow-blue-500/5 transition-all group flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
            <div className="size-32 lg:size-40 rounded-3xl overflow-hidden border-4 border-slate-50 dark:border-slate-800 shadow-lg shrink-0">
                <img src={doctor.image} alt={doctor.name} className="size-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>

            <div className="flex-1 min-w-0">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                    <div>
                        <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                            <h3 className="text-2xl font-black text-text-main dark:text-white">{doctor.name}</h3>
                            <span className="material-symbols-outlined text-primary text-xl">verified</span>
                        </div>
                        <p className="text-primary font-black uppercase tracking-widest text-[10px] mb-2">{doctor.specialty}</p>
                        <div className="flex items-center justify-center md:justify-start gap-4 text-sm text-slate-500 font-medium">
                            <div className="flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-lg text-slate-400">apartment</span>
                                {doctor.hospital}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="material-symbols-outlined text-lg text-slate-400">location_on</span>
                                {doctor.location}
                            </div>
                        </div>
                    </div>
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 text-center md:text-right">
                        <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1">Fee</p>
                        <p className="text-2xl font-black text-primary">৳{doctor.fee}</p>
                    </div>
                </div>

                <div className="flex flex-wrap justify-center md:justify-start gap-6 border-t border-slate-50 dark:border-slate-800 pt-6">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-orange-400 filled text-lg">star</span>
                        <span className="font-black text-sm">{doctor.rating}</span>
                        <span className="text-slate-400 text-xs font-bold">({doctor.reviews} Reviews)</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="size-2 rounded-full bg-green-500 animate-pulse"></div>
                        <span className="text-xs font-black text-green-600 dark:text-green-400 uppercase tracking-widest">Available {doctor.available}</span>
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-3 w-full md:w-auto shrink-0 self-center">
                <Link href={`/patient/doctors/${doctor.id}`} className="bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98] text-center">
                    Book Now
                </Link>
                <Link href={`/patient/doctors/${doctor.id}`} className="bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 px-8 py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all text-center">
                    View Profile
                </Link>
            </div>
        </div>
    );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div>
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4">{title}</h4>
            <div className="flex flex-col gap-3">
                {children}
            </div>
        </div>
    );
}

function FilterCheckbox({ label, count, checked, onChange }: { label: string; count?: string; checked?: boolean; onChange?: () => void }) {
    return (
        <label className="flex items-center justify-between cursor-pointer group">
            <div className="flex items-center gap-3">
                <div className={`size-5 rounded-lg border-2 transition-colors flex items-center justify-center ${checked ? "border-primary bg-primary/5" : "border-slate-200 dark:border-slate-700 group-hover:border-primary"}`}>
                    <div className={`size-2 bg-primary rounded-sm transition-opacity ${checked ? "opacity-100" : "opacity-0"}`}></div>
                </div>
                <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
                <span className={`text-sm font-bold transition-colors ${checked ? "text-primary" : "text-slate-600 dark:text-slate-400 group-hover:text-text-main dark:group-hover:text-white"}`}>{label}</span>
            </div>
            {count && <span className="text-[10px] font-black text-slate-400 bg-slate-50 dark:bg-slate-800 px-2 py-1 rounded-md">{count}</span>}
        </label>
    );
}
