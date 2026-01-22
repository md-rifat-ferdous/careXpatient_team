"use client";

import Link from "next/link";

export default function AboutPage() {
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
                            <Link className="text-sm font-medium hover:text-primary transition-colors" href="/services">Services</Link>
                            <Link className="text-sm font-bold text-primary" href="/about">About</Link>
                        </nav>
                        <Link href="/auth/login" className="bg-primary text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20">
                            Get Started
                        </Link>
                    </div>
                </div>
            </header>

            <main>
                {/* Hero Section / Our Story */}
                <section className="bg-white dark:bg-[#101723] px-6 py-16 lg:py-24 border-b border-slate-200 dark:border-slate-800">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                            <div className="flex flex-col gap-6">
                                <span className="inline-flex w-fit items-center px-4 py-1.5 rounded-full bg-primary/10 text-cyan-600 dark:text-primary text-xs font-bold tracking-widest uppercase">Our Story</span>
                                <h1 className="text-5xl lg:text-7xl font-black leading-tight tracking-tight text-text-main dark:text-white">
                                    Redefining Care for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-cyan-600">Bangladesh</span>
                                </h1>
                                <p className="text-lg lg:text-xl text-slate-500 dark:text-gray-400 font-normal leading-relaxed">
                                    Born from a vision to bridge the healthcare gap in Bangladesh, careXpatient connects millions with world-class medical expertise through cutting-edge technology. We believe geographic location should never be a barrier to quality healthcare.
                                </p>
                            </div>
                            <div className="relative">
                                <div className="relative aspect-video lg:aspect-square rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white dark:border-slate-800">
                                    <img src="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" alt="Our Story" />
                                </div>
                                <div className="absolute -bottom-6 -left-6 bg-white dark:bg-[#1a2c2e] p-8 rounded-3xl shadow-2xl border border-gray-100 dark:border-slate-700 hidden md:block">
                                    <p className="text-4xl font-black text-primary">50k+</p>
                                    <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Patients Served</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Our Mission */}
                <section className="px-6 py-20 lg:py-32 bg-slate-50 dark:bg-background-dark/30">
                    <div className="max-w-7xl mx-auto">
                        <div className="flex flex-col lg:flex-row gap-16 items-center">
                            <div className="w-full lg:w-1/2 order-2 lg:order-1">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="aspect-square rounded-3xl overflow-hidden shadow-xl border border-white dark:border-slate-800">
                                        <img src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&q=80&w=400" className="size-full object-cover transition-transform duration-500 hover:scale-110" alt="Mission 1" />
                                    </div>
                                    <div className="aspect-square rounded-3xl overflow-hidden shadow-xl mt-12 border border-white dark:border-slate-800">
                                        <img src="https://images.unsplash.com/photo-1551606717-40ef92723326?auto=format&fit=crop&q=80&w=400" className="size-full object-cover transition-transform duration-500 hover:scale-110" alt="Mission 2" />
                                    </div>
                                </div>
                            </div>
                            <div className="w-full lg:w-1/2 flex flex-col gap-10 order-1 lg:order-2">
                                <div className="space-y-4">
                                    <h2 className="text-4xl lg:text-5xl font-black text-text-main dark:text-white">Our Mission</h2>
                                    <p className="text-xl text-slate-500 dark:text-gray-400 leading-relaxed font-medium">
                                        In Bangladesh, access to quality healthcare is often a challenge of geography and timing. Our mission is to democratize medical services.
                                    </p>
                                </div>
                                <div className="flex flex-col gap-6">
                                    <MissionItem label="Instant specialist access for every citizen from Dhaka to remote villages" />
                                    <MissionItem label="Reducing the immense burden on physical hospital infrastructures" />
                                    <MissionItem label="Pioneering digital healthcare records for better diagnosis and continuity" />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Values */}
                <section className="px-6 py-20 lg:py-32 bg-white dark:bg-background-dark">
                    <div className="max-w-7xl mx-auto text-center mb-20">
                        <h2 className="text-4xl lg:text-5xl font-black text-text-main dark:text-white mb-6">Values that Drive Us</h2>
                        <p className="text-slate-500 dark:text-gray-400 max-w-2xl mx-auto text-lg font-medium">Our commitment to excellence is built on three core pillars that define every interaction on our platform.</p>
                    </div>
                    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                        <ValueCard
                            icon="stethoscope"
                            title="Clinical Excellence"
                            desc="Every doctor on our platform is strictly verified through BMDC records to ensure the highest standard of care."
                        />
                        <ValueCard
                            icon="favorite"
                            title="Patient-First Culture"
                            desc="Empathy is at the heart of our service. We prioritize patient comfort, ease, and dignity above all else."
                        />
                        <ValueCard
                            icon="shield"
                            title="Data Privacy"
                            desc="Your health data is sacred. We use enterprise-grade encryption to protect your medical history and consultations."
                        />
                    </div>
                </section>

                {/* Leadership */}
                <section className="px-6 py-20 lg:py-32 bg-slate-50 dark:bg-background-dark/30">
                    <div className="max-w-7xl mx-auto flex flex-col gap-16">
                        <div className="flex flex-col md:flex-row justify-between items-end gap-8 text-center md:text-left">
                            <div className="max-w-xl">
                                <h2 className="text-4xl lg:text-5xl font-black text-text-main dark:text-white mb-6">Our Leadership</h2>
                                <p className="text-slate-500 dark:text-gray-400 text-xl font-medium">Guided by experts from medicine, technology, and operations focused on revolutionizing healthcare.</p>
                            </div>
                            <button className="px-10 py-4 rounded-2xl bg-primary text-white font-black uppercase text-xs tracking-widest hover:bg-blue-600 transition-all shadow-xl shadow-blue-500/20">
                                Join our Team
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            <LeaderCard name="Dr. Farhana Ahmed" role="Chief Medical Officer" img="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400" />
                            <LeaderCard name="Rahat Chowdhury" role="CTO & Founder" img="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400" />
                            <LeaderCard name="Anika Kabir" role="Head of Operations" img="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" />
                            <LeaderCard name="Saif Ullah" role="Head of Product" img="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" />
                        </div>
                    </div>
                </section>
            </main>

            <footer className="bg-white dark:bg-[#101723] border-t border-slate-200 dark:border-slate-800 py-12 px-6">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-primary text-3xl">medical_services</span>
                        <span className="text-xl font-bold">careXpatient</span>
                    </div>
                    <div className="flex gap-8 text-sm text-slate-500">
                        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
                        <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
                        <Link href="/patient/doctors" className="hover:text-primary transition-colors">Find Doctors</Link>
                    </div>
                    <p className="text-sm text-slate-400">© 2024 careXpatient Bangladesh Ltd. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}

function MissionItem({ label }: { label: string }) {
    return (
        <div className="flex gap-5 items-start bg-white dark:bg-[#1a2c2e] p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-primary text-xl font-bold">check</span>
            </div>
            <p className="text-text-main dark:text-gray-200 font-bold leading-tight">{label}</p>
        </div>
    );
}

function ValueCard({ icon, title, desc }: { icon: string; title: string; desc: string }) {
    return (
        <div className="bg-white dark:bg-[#1a2c2e] p-12 rounded-[3.5rem] shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col items-center text-center group hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
            <div className="size-20 bg-primary/10 rounded-3xl flex items-center justify-center text-primary mb-8 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                <span className="material-symbols-outlined text-5xl">{icon}</span>
            </div>
            <h3 className="text-2xl font-black mb-4">{title}</h3>
            <p className="text-slate-500 dark:text-gray-400 font-medium leading-relaxed">{desc}</p>
        </div>
    );
}

function LeaderCard({ name, role, img }: { name: string; role: string; img: string }) {
    return (
        <div className="group">
            <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden mb-6 bg-slate-100 dark:bg-slate-800 shadow-lg border-4 border-white dark:border-slate-800">
                <img src={img} alt={name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                    <span className="material-symbols-outlined text-white text-3xl font-bold">verified</span>
                </div>
            </div>
            <h4 className="text-2xl font-black text-text-main dark:text-white leading-tight">{name}</h4>
            <p className="text-primary font-black uppercase tracking-widest text-xs mt-1">{role}</p>
        </div>
    );
}
