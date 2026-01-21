"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import NextImage from "next/image";
import LanguageSwitcher from "./LanguageSwitcher";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

export default function DashboardHeader({ title }: { title: string }) {
    const { data: session } = useSession();

    return (
        <header className="h-20 bg-white/80 dark:bg-[#1a2636]/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-6 lg:px-8 shrink-0 sticky top-0 z-30 w-full">
            <div className="flex items-center gap-4 lg:hidden">
                <button className="text-text-main dark:text-white p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg">
                    <span className="material-symbols-outlined">menu</span>
                </button>
                <h2 className="text-lg font-bold text-text-main dark:text-white">{title}</h2>
            </div>

            {/* Profile Switcher (UI Kit Style) */}
            <div className="hidden lg:flex items-center">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-full px-4 py-2 border border-transparent hover:border-primary/30 transition-all cursor-pointer group">
                            <div className="flex flex-col mr-3 text-right">
                                <span className="text-[9px] uppercase font-black text-slate-500 dark:text-slate-400 tracking-widest">Viewing Profile</span>
                                <span className="text-sm font-bold text-text-main dark:text-white leading-tight">{session?.user?.name || "User"}</span>
                            </div>
                            <div className="size-9 rounded-full bg-primary text-white flex items-center justify-center text-sm font-black shadow-lg shadow-blue-500/20 group-hover:scale-105 transition-transform">
                                {session?.user?.name?.substring(0, 2).toUpperCase() || "UX"}
                            </div>
                            <span className="material-symbols-outlined ml-2 text-slate-400 group-hover:text-primary transition-colors">expand_more</span>
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-64 rounded-2xl p-2 shadow-2xl" align="start">
                        <DropdownMenuLabel className="px-3 py-2 text-xs font-black uppercase tracking-widest text-slate-400">Switch Profile</DropdownMenuLabel>
                        <DropdownMenuItem className="flex gap-3 p-3 rounded-xl cursor-pointer">
                            <div className="size-8 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold">ME</div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold">{session?.user?.name}</span>
                                <span className="text-[10px] text-slate-500 font-medium">Primary Account</span>
                            </div>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="flex gap-3 p-3 rounded-xl cursor-pointer opacity-50">
                            <div className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs">
                                <span className="material-symbols-outlined text-sm">add</span>
                            </div>
                            <span className="text-sm font-bold">Add Family Member</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>

            <div className="flex items-center gap-4 ml-auto">
                <LanguageSwitcher />

                {/* Search stub */}
                <div className="hidden md:flex items-center relative group">
                    <span className="material-symbols-outlined absolute left-3 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                    <input
                        type="text"
                        placeholder="Search symptoms, doctors..."
                        className="h-10 pl-10 pr-4 bg-slate-50 dark:bg-slate-900 border-transparent focus:border-primary/20 focus:ring-4 focus:ring-primary/5 rounded-xl text-sm transition-all w-64"
                    />
                </div>

                <Link
                    href={session?.user?.role ? `/${session.user.role.toLowerCase()}/notifications` : "/patient/notifications"}
                    className="size-11 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-primary/10 hover:text-primary transition-all relative"
                >
                    <span className="material-symbols-outlined">notifications</span>
                    <span className="absolute top-2.5 right-2.5 size-2.5 bg-red-500 rounded-full border-2 border-white dark:border-[#1a2636] animate-pulse"></span>
                </Link>

                <div className="w-px h-8 bg-slate-200 dark:bg-slate-700 mx-1 hidden sm:block"></div>

                <div className="size-11 rounded-xl border-2 border-white dark:border-slate-800 shadow-xl cursor-pointer overflow-hidden group relative">
                    <NextImage
                        src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100"
                        alt="User"
                        fill
                        className="object-cover group-hover:scale-110 transition-transform"
                    />
                </div>
            </div>
        </header>
    );
}
