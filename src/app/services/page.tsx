"use client";

import Link from "next/link";

const services = [
    {
        title: "Video Consultation",
        description: "Connect with board-certified doctors within minutes from the comfort of your home. High-quality video calls with secure data encryption.",
        icon: "videocam",
        features: ["24/7 Availability", "Secure Messaging", "Digital Prescriptions", "Instant Follow-ups"],
        link: "/patient/doctors",
        image: "https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&q=80&w=800",
        color: "blue"
    },
    {
        title: "Lab Tests at Home",
        description: "Save time and effort. Our certified phlebotomists collect samples from your doorstep and reports are delivered digitally.",
        icon: "biotech",
        features: ["Home Collection", "Verified Labs", "Stat Accuracy", "PDF Reports"],
        link: "/patient/lab-tests",
        image: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=800",
        color: "emerald"
    },
    {
        title: "Nursing & Home Care",
        description: "Professional medical assistance for post-surgery recovery, elderly care, and physiotherapy in a familiar environment.",
        icon: "home_health",
        features: ["Experienced Nurses", "Elderly Support", "Physiotherapy", "Medical Equipment"],
        link: "#",
        image: "https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?auto=format&fit=crop&q=80&w=800",
        color: "purple"
    }
];

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
            {/* Header */}
            <header className="bg-white dark:bg-[#101723] border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-3xl">medical_services</span>
                        <span className="text-xl font-bold">careXpatient</span>
                    </Link>
                    <div className="flex items-center gap-6">
                        <nav className="hidden md:flex items-center gap-8 mr-6">
                            <Link className="text-sm font-medium hover:text-primary transition-colors" href="/patient/doctors">Doctors</Link>
                            <Link className="text-sm font-bold text-primary" href="/services">Services</Link>
                            <Link className="text-sm font-medium hover:text-primary transition-colors" href="/about">About</Link>
                        </nav>
                        <Link href="/auth/login" className="bg-primary text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20">
                            Get Started
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-16">
                <div className="text-center mb-16">
                    <h1 className="text-4xl lg:text-6xl font-black mb-4">Our Medical <span className="text-primary">Services</span></h1>
                    <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-lg">
                        Providing top-tier healthcare solutions tailored to your modern lifestyle.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-12">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} bg-white dark:bg-[#1a2230] rounded-[3rem] overflow-hidden shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-2xl transition-all duration-500`}
                        >
                            <div className="lg:w-1/2 h-80 lg:h-auto relative overflow-hidden">
                                <img src={service.image} alt={service.title} className="size-full object-cover transition-transform duration-700 hover:scale-110" />
                                <div className="absolute inset-0 bg-gradient-to-tr from-black/40 to-transparent"></div>
                                <div className="absolute bottom-8 left-8">
                                    <div className="flex items-center gap-3 bg-white/20 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/30 text-white">
                                        <span className="material-symbols-outlined">{service.icon}</span>
                                        <span className="font-bold text-sm uppercase tracking-widest">{service.title}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="lg:w-1/2 p-10 lg:p-16 flex flex-col justify-center">
                                <h2 className="text-3xl font-black mb-6">{service.title}</h2>
                                <p className="text-slate-500 dark:text-slate-400 text-lg leading-relaxed mb-8">
                                    {service.description}
                                </p>
                                <div className="grid grid-cols-2 gap-4 mb-10">
                                    {service.features.map((feature, fIndex) => (
                                        <div key={fIndex} className="flex items-center gap-2">
                                            <span className="material-symbols-outlined text-primary text-[20px]">check_circle</span>
                                            <span className="text-sm font-bold text-slate-600 dark:text-slate-300">{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex">
                                    <Link
                                        href={service.link}
                                        className="bg-primary hover:bg-blue-600 text-white px-10 py-4 rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-blue-500/20 transition-all active:scale-95"
                                    >
                                        Explore More
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>

            <footer className="bg-white dark:bg-[#101723] border-t border-slate-200 dark:border-slate-800 py-12 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <p className="text-sm text-slate-400">© 2024 careXpatient. All rights reserved.</p>
                    <div className="flex gap-8 text-sm text-slate-500">
                        <Link href="/" className="hover:text-primary">Home</Link>
                        <Link href="/patient/doctors" className="hover:text-primary">Find Doctors</Link>
                        <Link href="#" className="hover:text-primary">Contact</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
}
