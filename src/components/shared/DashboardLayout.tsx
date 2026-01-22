"use client";

import { useSession } from "next-auth/react";
import DashboardSidebar from "./DashboardSidebar";
import DashboardHeader from "./DashboardHeader";

export default function DashboardLayout({
    children,
    title = "Dashboard",
}: {
    children: React.ReactNode;
    title?: string;
}) {
    const { data: session } = useSession();

    return (
        <div className="flex bg-background-light dark:bg-background-dark text-text-main dark:text-white min-h-screen">
            <DashboardSidebar role={session?.user?.role} />

            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                <DashboardHeader title={title} />

                <main className="flex-1 overflow-y-auto p-6 lg:p-10 bg-slate-50/30 dark:bg-slate-900/10">
                    <div className="max-w-7xl mx-auto">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
}
