"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";

interface SidebarItem {
    icon: string;
    label: string;
    href: string;
}

const patientItems: SidebarItem[] = [
    { icon: "dashboard", label: "Dashboard", href: "/patient/dashboard" },
    { icon: "calendar_month", label: "Appointments", href: "/patient/appointments" },
    { icon: "biotech", label: "Lab Tests", href: "/patient/lab-tests" },
    { icon: "description", label: "Reports", href: "/patient/reports" },
    { icon: "medication", label: "Prescriptions", href: "/patient/prescriptions" },
    { icon: "family_restroom", label: "Family Profile", href: "/patient/family" },
];

const doctorItems: SidebarItem[] = [
    { icon: "dashboard", label: "Dashboard", href: "/doctor/dashboard" },
    { icon: "calendar_month", label: "Appointments", href: "/doctor/appointments" },
    { icon: "clinical_notes", label: "Patient Records", href: "/doctor/patients" },
    { icon: "schedule", label: "Slot Management", href: "/doctor/slots" },
    { icon: "payments", label: "Earnings", href: "/doctor/earnings" },
    { icon: "settings", label: "Settings", href: "/doctor/settings" },
];

const labItems: SidebarItem[] = [
    { icon: "dashboard", label: "Dashboard", href: "/lab/dashboard" },
    { icon: "queue", label: "Test Queue", href: "/lab/queue" },
    { icon: "upload_file", label: "Upload Reports", href: "/lab/upload" },
    { icon: "inventory", label: "Inventory", href: "/lab/inventory" },
    { icon: "settings", label: "Settings", href: "/lab/settings" },
];

const adminItems: SidebarItem[] = [
    { icon: "analytics", label: "Main Dashboard", href: "/admin/dashboard" },
    { icon: "verified", label: "Verifications", href: "/admin/verifications" },
    { icon: "payments", label: "Global Ledger", href: "/admin/ledger" },
    { icon: "groups", label: "All Users", href: "/admin/users" },
    { icon: "settings", label: "Global Settings", href: "/admin/settings" },
];


export default function DashboardSidebar({ role = "PATIENT" }: { role?: string }) {
    const pathname = usePathname();

    let items = patientItems;
    if (role === "DOCTOR") items = doctorItems;
    if (role === "LAB") items = labItems;
    if (role === "ADMIN") items = adminItems;

    return (
        <aside className="w-72 bg-white dark:bg-[#1a2636] border-r border-slate-200 dark:border-slate-800 flex-col justify-between hidden lg:flex shrink-0 z-20 h-screen sticky top-0">
            <div className="flex flex-col h-full">
                <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                    <Link href="/" className="flex gap-3 items-center">
                        <div className="bg-primary/10 flex items-center justify-center rounded-lg size-10 text-primary">
                            <span className="material-symbols-outlined text-3xl">local_hospital</span>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-text-main dark:text-white text-lg font-bold leading-none tracking-tight">careXpatient</h1>
                            <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider mt-1">Healthcare Portal</p>
                        </div>
                    </Link>
                </div>

                <nav className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-2">
                    {items.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${isActive
                                    ? "bg-primary/10 text-primary font-bold shadow-sm"
                                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-text-main dark:hover:text-white"
                                    }`}
                            >
                                <span className={`material-symbols-outlined ${isActive ? "" : "text-slate-400 group-hover:text-text-main dark:group-hover:text-white"}`}>
                                    {item.icon}
                                </span>
                                <span className="text-sm">{item.label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-slate-100 dark:border-slate-800">
                    <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="w-full flex items-center justify-center gap-2 rounded-xl h-12 bg-red-50 hover:bg-red-100 dark:bg-red-950/20 dark:hover:bg-red-950/40 text-red-600 dark:text-red-400 text-sm font-bold transition-colors"
                    >
                        <span className="material-symbols-outlined text-[20px]">logout</span>
                        <span>Log Out</span>
                    </button>
                </div>
            </div>
        </aside>
    );
}
