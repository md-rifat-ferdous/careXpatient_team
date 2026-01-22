"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useSession } from "next-auth/react";

export default function DoctorProfilePage() {
    const params = useParams();
    const { data: session } = useSession();
    const [doctorData, setDoctorData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selectedDay, setSelectedDay] = useState<"today" | "tomorrow">("today");
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
    const [booking, setBooking] = useState(false);
    const [booked, setBooked] = useState(false);

    useEffect(() => {
        const fetchDoctor = async () => {
            try {
                const res = await fetch("/api/doctors"); // We'll filter on client for simplicity or create GET /api/doctors/[id]
                const data = await res.json();
                const doctor = data.find((d: any) => d.id === params.id);
                setDoctorData(doctor);
            } catch (error) {
                console.error("Error fetching doctor:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchDoctor();
    }, [params.id]);

    const handleBooking = async () => {
        if (!selectedSlot || !session) return;
        setBooking(true);
        try {
            const res = await fetch("/api/appointments/book", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    doctorId: doctorData.id,
                    appointmentDate: selectedDay === "today" ? new Date().toISOString() : new Date(Date.now() + 86400000).toISOString(),
                    type: "IN_PERSON",
                    symptoms: "Checkup"
                }),
            });
            if (res.ok) setBooked(true);
        } catch (error) {
            console.error("Booking error:", error);
        } finally {
            setBooking(false);
        }
    };

    if (loading) return <div className="p-20 text-center animate-pulse">Loading profile...</div>;
    if (!doctorData) return <div className="p-20 text-center">Doctor not found.</div>;

    return (
        <div className="flex flex-col gap-8 pb-20">
            {/* Breadcrumbs */}
            <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
                <Link href="/patient/doctors" className="hover:text-primary transition-colors">Find Doctors</Link>
                <span className="material-symbols-outlined text-sm">chevron_right</span>
                <span className="text-slate-600 dark:text-slate-300">Doctor Profile</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Info */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Header Card */}
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full blur-2xl"></div>

                        <div className="size-40 rounded-[2.5rem] overflow-hidden border-4 border-slate-50 dark:border-slate-800 shadow-xl shrink-0">
                            <img src={doctorData.image} alt={doctorData.name} className="size-full object-cover" />
                        </div>

                        <div className="flex-1 space-y-4">
                            <div>
                                <div className="flex items-center justify-center md:justify-start gap-2 mb-1">
                                    <h1 className="text-3xl font-black text-text-main dark:text-white">{doctorData.name}</h1>
                                    <span className="material-symbols-outlined text-primary text-2xl">verified</span>
                                </div>
                                <p className="text-primary font-black uppercase tracking-widest text-xs mb-2">{doctorData.specialty}</p>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-bold max-w-md">{doctorData.degree}</p>
                            </div>

                            <div className="flex flex-wrap justify-center md:justify-start gap-6 border-t border-slate-50 dark:border-slate-800 pt-4">
                                <StatItem label="Experience" value={doctorData.experience} icon="work_history" />
                                <StatItem label="Rating" value={`${doctorData.rating} (${doctorData.reviews})`} icon="star" iconClass="text-orange-400" />
                                <StatItem label="Patients" value={doctorData.patients} icon="groups" />
                            </div>
                        </div>
                    </div>

                    {/* About Section */}
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <h3 className="text-xl font-bold mb-4">About Doctor</h3>
                        <p className="text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                            {doctorData.about}
                        </p>
                    </div>

                    {/* Services Section */}
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <h3 className="text-xl font-bold mb-6">Expertise & Services</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {doctorData.services.map(service => (
                                <div key={service} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800/50">
                                    <span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                    <span className="text-sm font-bold text-slate-700 dark:text-slate-300">{service}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Booking */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-6">
                        <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm border-t-4 border-t-primary">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="text-xl font-bold">Book Visit</h3>
                                <div className="text-right">
                                    <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1">Fee</p>
                                    <p className="text-2xl font-black text-primary">৳{doctorData.fee}</p>
                                </div>
                            </div>

                            {/* Day Selection */}
                            <div className="flex gap-2 p-1.5 bg-slate-50 dark:bg-slate-900/50 rounded-2xl mb-8">
                                <button
                                    onClick={() => setSelectedDay("today")}
                                    className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${selectedDay === "today" ? "bg-white dark:bg-[#1a2636] shadow-sm text-primary" : "text-slate-400"}`}
                                >
                                    Today
                                </button>
                                <button
                                    onClick={() => setSelectedDay("tomorrow")}
                                    className={`flex-1 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${selectedDay === "tomorrow" ? "bg-white dark:bg-[#1a2636] shadow-sm text-primary" : "text-slate-400"}`}
                                >
                                    Tomorrow
                                </button>
                            </div>

                            {/* Slot Selection */}
                            <div className="space-y-4 mb-8">
                                <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Select Available Slot</p>
                                <div className="grid grid-cols-3 gap-3">
                                    {doctorData.slots[selectedDay].map(slot => (
                                        <button
                                            key={slot}
                                            onClick={() => setSelectedSlot(slot)}
                                            className={`py-3 rounded-xl text-[10px] font-black transition-all border-2 ${selectedSlot === slot ? "border-primary bg-primary/5 text-primary" : "border-slate-50 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-primary/30"}`}
                                        >
                                            {slot}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                {booked ? (
                                    <div className="bg-green-50 dark:bg-green-900/10 p-6 rounded-2xl border border-green-100 dark:border-green-900/30 text-center">
                                        <span className="material-symbols-outlined text-green-500 text-4xl mb-2">check_circle</span>
                                        <h4 className="font-bold text-green-800 dark:text-green-300">Appointment Booked!</h4>
                                        <p className="text-xs text-green-600/80 dark:text-green-400/80 mt-1 font-medium italic">Check your dashboard for details.</p>
                                        <Link href="/patient/dashboard" className="block mt-4 text-xs font-black text-primary hover:underline">Go to Dashboard</Link>
                                    </div>
                                ) : (
                                    <>
                                        <button
                                            onClick={handleBooking}
                                            disabled={!selectedSlot || booking}
                                            className={`w-full py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-lg shadow-blue-500/10 ${selectedSlot && !booking ? "bg-primary text-white hover:bg-blue-600 active:scale-[0.98]" : "bg-slate-100 text-slate-400 cursor-not-allowed"}`}
                                        >
                                            {booking ? "Processing..." : "Confirm Booking"}
                                        </button>
                                        <p className="text-center text-[10px] text-slate-400 font-bold italic">No payment required now. Pay at chamber.</p>
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="bg-blue-50 dark:bg-blue-900/10 rounded-[2rem] p-6 border border-blue-100 dark:border-blue-900/30">
                            <div className="flex gap-3 items-start">
                                <span className="material-symbols-outlined text-primary">info</span>
                                <div>
                                    <h4 className="text-sm font-bold text-blue-800 dark:text-blue-300">Rescheduling Policy</h4>
                                    <p className="text-xs text-blue-600/80 dark:text-blue-400/80 mt-1 font-medium italic">
                                        You can reschedule or cancel your appointment up to 2 hours before the scheduled time.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatItem({ icon, label, value, iconClass = "text-primary" }: { icon: string, label: string, value: string, iconClass?: string }) {
    return (
        <div className="flex items-center gap-3">
            <div className={`size-10 rounded-xl bg-slate-50 dark:bg-slate-900 flex items-center justify-center`}>
                <span className={`material-symbols-outlined ${iconClass} text-lg`}>{icon}</span>
            </div>
            <div>
                <p className="text-[9px] uppercase font-black text-slate-400 tracking-widest">{label}</p>
                <p className="text-sm font-black text-text-main dark:text-white leading-none whitespace-nowrap">{value}</p>
            </div>
        </div>
    );
}
