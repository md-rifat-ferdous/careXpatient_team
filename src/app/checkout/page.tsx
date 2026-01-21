"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const paymentMethods = [
    { id: "bkash", name: "bKash", icon: "https://logos-world.net/wp-content/uploads/2022/07/bKash-Logo.png", color: "bg-[#e2136e]" },
    { id: "nagad", name: "Nagad", icon: "https://upload.wikimedia.org/wikipedia/en/thumb/8/89/Nagad_Logo.svg/1200px-Nagad_Logo.svg.png", color: "bg-[#f7941d]" },
    { id: "rocket", name: "Rocket", icon: "https://www.dutchbanglabank.com/img/rocket-logo.png", color: "bg-[#8c3494]" },
    { id: "card", name: "Credit/Debit Card", icon: "💳", color: "bg-slate-800" },
];

export default function CheckoutPage() {
    const [selectedMethod, setSelectedMethod] = useState("bkash");
    const router = useRouter();

    const handlePayment = () => {
        // Simulate payment process
        router.push("/payment/success");
    };

    return (
        <div className="flex flex-col gap-8 pb-20 max-w-4xl mx-auto">
            <div className="flex flex-col gap-2 text-center">
                <h1 className="text-4xl font-black tracking-tight text-text-main dark:text-white">Secure Checkout</h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-lg">Choose your preferred payment method to finalize booking.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Payment Methods */}
                <div className="space-y-6">
                    <h3 className="text-xl font-black ml-2">Select Method</h3>
                    <div className="grid grid-cols-1 gap-4">
                        {paymentMethods.map(method => (
                            <button
                                key={method.id}
                                onClick={() => setSelectedMethod(method.id)}
                                className={`p-6 rounded-[2rem] border-2 transition-all flex items-center justify-between group ${selectedMethod === method.id
                                        ? "border-primary bg-primary/5 shadow-xl shadow-blue-500/5"
                                        : "border-slate-50 dark:border-slate-800 bg-white dark:bg-[#1a2636] hover:border-primary/30"
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`size-12 rounded-2xl ${method.color} flex items-center justify-center text-white overflow-hidden p-2`}>
                                        {method.id === 'card' ? <span className="text-2xl">{method.icon}</span> : <img src={method.icon} className="size-full object-contain" alt={method.name} />}
                                    </div>
                                    <span className={`font-black uppercase tracking-widest text-xs ${selectedMethod === method.id ? 'text-primary' : 'text-slate-600 dark:text-slate-400'}`}>
                                        {method.name}
                                    </span>
                                </div>
                                <div className={`size-6 rounded-full border-2 flex items-center justify-center transition-all ${selectedMethod === method.id ? 'border-primary bg-primary' : 'border-slate-200'}`}>
                                    {selectedMethod === method.id && <div className="size-2 bg-white rounded-full"></div>}
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Order Summary & Pay */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-8 lg:p-10 border border-slate-100 dark:border-slate-800 shadow-xl border-t-4 border-t-primary">
                        <h3 className="text-xl font-black mb-8">Order Summary</h3>

                        <div className="space-y-4 mb-8">
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-bold text-slate-500">Service Fee</span>
                                <span className="text-sm font-black text-text-main dark:text-white">৳1,500</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-sm font-bold text-slate-500">VAT (5%)</span>
                                <span className="text-sm font-black text-text-main dark:text-white">৳75</span>
                            </div>
                            <div className="pt-4 border-t border-dashed border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                <span className="text-lg font-black tracking-tight">Total Payable</span>
                                <span className="text-3xl font-black text-primary">৳1,575</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <button
                                onClick={handlePayment}
                                className="w-full py-5 rounded-[1.5rem] bg-primary text-white text-xs font-black uppercase tracking-widest shadow-2xl shadow-blue-500/20 hover:bg-blue-600 hover:scale-[0.98] transition-all flex items-center justify-center gap-3">
                                <span className="material-symbols-outlined">lock</span>
                                Pay ৳1,575 Now
                            </button>
                            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                                Encrypted & Secure Payment
                            </p>
                        </div>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-[2rem] border border-slate-100 dark:border-slate-800/50">
                        <div className="flex gap-4">
                            <span className="material-symbols-outlined text-primary">verified_user</span>
                            <div>
                                <h4 className="text-sm font-bold">Cancellation Policy</h4>
                                <p className="text-[10px] text-slate-500 font-medium mt-1 leading-relaxed">
                                    Full refund if cancelled 2 hours before the appointment. Digital processing fee of ৳25 may apply.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
