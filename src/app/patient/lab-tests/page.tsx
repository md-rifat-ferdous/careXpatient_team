"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const tests = [
    {
        id: "1",
        name: "Complete Blood Count (CBC)",
        description: "Includes 24 parameters • Hemoglobin, RBC, WBC & more",
        tat: "24 hrs",
        fasting: "No fasting required",
        price: "450",
        category: "Blood",
        featured: true,
    },
    {
        id: "2",
        name: "Lipid Profile",
        description: "Cholesterol, Triglycerides, HDL, LDL, VLDL",
        tat: "12 hrs",
        fasting: "Fasting 10-12 hrs",
        price: "1200",
        category: "Diabetes",
    },
    {
        id: "3",
        name: "HbA1c (Glycosylated Hemoglobin)",
        description: "Average blood sugar level over past 3 months",
        tat: "6 hrs",
        fasting: "No fasting required",
        price: "800",
        category: "Diabetes",
        featured: true,
    },
    {
        id: "4",
        name: "Thyroid Profile (T3, T4, TSH)",
        description: "Evaluate thyroid function",
        tat: "24 hrs",
        fasting: "No fasting required",
        price: "1600",
        category: "Blood",
    },
];

export default function LabTestBookingPage() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [cart, setCart] = useState<string[]>([]);
    const [homeCollection, setHomeCollection] = useState(true);
    const [booking, setBooking] = useState(false);

    const categories = ["All", "Blood", "Urine", "Imaging", "Diabetes", "Fever"];

    const filteredTests = tests.filter(test => {
        const matchesSearch = test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            test.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === "All" || test.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const toggleCart = (id: string) => {
        setCart(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
    };

    const selectedTests = tests.filter(t => cart.includes(t.id));
    const subtotal = selectedTests.reduce((acc, t) => acc + parseInt(t.price), 0);
    const total = subtotal + (homeCollection && cart.length > 0 ? 100 : 0);

    const handleConfirmBooking = async () => {
        if (cart.length === 0) return;

        setBooking(true);
        try {
            const response = await fetch("/api/lab/book", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    tests: selectedTests,
                    homeCollection,
                    total,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                alert(`Booking successful! ${data.testCount} test(s) booked.`);
                setCart([]);
                router.push("/patient/lab-tests");
            } else {
                alert(data.message || "Booking failed");
            }
        } catch (error) {
            console.error("Booking error:", error);
            alert("An error occurred while booking");
        } finally {
            setBooking(false);
        }
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20">
            {/* Left Column: Test Catalog */}
            <div className="lg:col-span-8 space-y-8">
                <div className="flex flex-col gap-2">
                    <h1 className="text-4xl font-black tracking-tight text-text-main dark:text-white">Book Lab Tests</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Choose from 500+ certified tests available for home collection or lab visit.</p>
                </div>

                {/* Search & Categories */}
                <div className="space-y-6">
                    <div className="relative group">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                        <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full h-14 pl-12 pr-4 bg-white dark:bg-[#1a2636] border border-slate-100 dark:border-slate-800 rounded-[1.25rem] shadow-sm focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all font-bold text-sm"
                            placeholder="Search for test name, package, or health concern..."
                        />
                    </div>

                    <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setSelectedCategory(cat)}
                                className={`h-11 px-6 rounded-full text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${selectedCategory === cat
                                        ? "bg-primary text-white shadow-lg shadow-blue-500/20"
                                        : "bg-white dark:bg-[#1a2636] text-slate-500 border border-slate-100 dark:border-slate-800 hover:bg-slate-50"
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Test List */}
                <div className="flex flex-col gap-4">
                    {filteredTests.map(test => (
                        <div key={test.id} className="group flex flex-col sm:flex-row gap-6 bg-white dark:bg-[#1a2636] rounded-[2rem] p-6 border border-slate-50 dark:border-slate-800 shadow-sm hover:border-primary/50 hover:shadow-xl hover:shadow-blue-500/5 transition-all relative overflow-hidden">
                            <div className={`absolute left-0 top-0 bottom-0 w-1.5 bg-primary transition-opacity ${cart.includes(test.id) ? "opacity-100" : "opacity-0"}`}></div>

                            <div className="flex items-start gap-4 flex-1">
                                <button
                                    onClick={() => toggleCart(test.id)}
                                    className={`size-6 rounded-lg border-2 flex items-center justify-center transition-all mt-1 ${cart.includes(test.id) ? "border-primary bg-primary text-white" : "border-slate-200 dark:border-slate-700 group-hover:border-primary"}`}
                                >
                                    {cart.includes(test.id) && <span className="material-symbols-outlined text-[16px] font-black">check</span>}
                                </button>

                                <div className="space-y-2">
                                    <h3 className="text-xl font-black text-text-main dark:text-white">{test.name}</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{test.description}</p>

                                    <div className="flex items-center gap-4">
                                        <span className="inline-flex items-center gap-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-3 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest">
                                            <span className="material-symbols-outlined text-[14px]">bolt</span> TAT: {test.tat}
                                        </span>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 italic">{test.fasting}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 pl-10 sm:pl-0 shrink-0">
                                <p className="text-2xl font-black text-text-main dark:text-white">৳{test.price}</p>
                                <button className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline">Details</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Column: Checkout Sidebar */}
            <aside className="lg:col-span-4">
                <div className="sticky top-24 space-y-6">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] shadow-xl border border-slate-100 dark:border-slate-800 overflow-hidden">
                        <div className="p-8 border-b border-slate-50 dark:border-slate-800">
                            <h3 className="text-xl font-black">Order Summary</h3>
                            <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">{cart.length} Tests Selected</p>
                        </div>

                        <div className="p-8 space-y-6">
                            {selectedTests.length === 0 ? (
                                <div className="py-10 text-center">
                                    <span className="material-symbols-outlined text-4xl text-slate-200 mb-2">shopping_basket</span>
                                    <p className="text-sm font-bold text-slate-400 italic">Your cart is empty</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {selectedTests.map(t => (
                                        <div key={t.id} className="flex justify-between items-start gap-4">
                                            <span className="text-sm font-bold text-slate-600 dark:text-slate-300">{t.name}</span>
                                            <span className="text-sm font-black whitespace-nowrap">৳{t.price}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            <div className="pt-6 border-t border-slate-50 dark:border-slate-800 space-y-6">
                                {/* Home Collection Toggle */}
                                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-900 rounded-[1.5rem]">
                                    <div className="flex items-center gap-3">
                                        <span className="material-symbols-outlined text-primary">home_health</span>
                                        <div>
                                            <p className="text-xs font-black text-text-main dark:text-white uppercase tracking-tight">Home Collection</p>
                                            <p className="text-[10px] text-slate-400 font-bold italic">+৳100</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => setHomeCollection(!homeCollection)}
                                        className={`relative w-12 h-7 rounded-full transition-colors ${homeCollection ? "bg-primary" : "bg-slate-200 dark:bg-slate-800"}`}
                                    >
                                        <div className={`absolute top-1 size-5 bg-white rounded-full shadow-sm transition-transform ${homeCollection ? "translate-x-6" : "translate-x-1"}`}></div>
                                    </button>
                                </div>

                                {/* Totals */}
                                <div className="space-y-3">
                                    <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                                        <span>Subtotal</span>
                                        <span>৳{subtotal}</span>
                                    </div>
                                    {homeCollection && cart.length > 0 && (
                                        <div className="flex justify-between text-xs font-bold text-slate-400 uppercase tracking-widest">
                                            <span>Service Fee</span>
                                            <span>৳100</span>
                                        </div>
                                    )}
                                    <div className="flex justify-between items-center pt-3 border-t-2 border-dashed border-slate-100 dark:border-slate-800">
                                        <span className="text-lg font-black tracking-tight">Total Payable</span>
                                        <span className="text-2xl font-black text-primary">৳{total}</span>
                                    </div>
                                </div>

                                <button
                                    disabled={cart.length === 0 || booking}
                                    onClick={handleConfirmBooking}
                                    className={`w-full py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all shadow-xl shadow-blue-500/10 flex items-center justify-center gap-2 ${cart.length > 0 && !booking ? "bg-primary text-white hover:bg-blue-600 active:scale-[0.98]" : "bg-slate-100 text-slate-400 cursor-not-allowed"
                                        }`}
                                >
                                    {booking ? "Processing..." : "Confirm Booking"}
                                    <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-center gap-6 opacity-60">
                        <div className="flex items-center gap-1.5 font-black text-[9px] uppercase tracking-widest text-slate-500">
                            <span className="material-symbols-outlined text-base">verified</span>
                            ISO Certified
                        </div>
                        <div className="size-1 bg-slate-300 rounded-full"></div>
                        <div className="flex items-center gap-1.5 font-black text-[9px] uppercase tracking-widest text-slate-500">
                            <span className="material-symbols-outlined text-base">security</span>
                            Safe Payment
                        </div>
                    </div>
                </div>
            </aside>
        </div>
    );
}
