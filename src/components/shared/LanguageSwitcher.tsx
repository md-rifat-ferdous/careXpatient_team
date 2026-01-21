"use client";

import { useState } from "react";

export default function LanguageSwitcher() {
    const [lang, setLang] = useState("EN");

    const toggleLang = () => {
        setLang(prev => prev === "EN" ? "BN" : "EN");
        // In a real app, this would use next-intl to switch locales
    };

    return (
        <button
            onClick={toggleLang}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl hover:border-primary/50 transition-all group"
        >
            <div className={`size-5 rounded-md flex items-center justify-center text-[10px] font-black tracking-tight ${lang === 'EN' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'}`}>
                EN
            </div>
            <div className={`size-5 rounded-md flex items-center justify-center text-[10px] font-black tracking-tight ${lang === 'BN' ? 'bg-primary text-white' : 'bg-slate-100 text-slate-500'}`}>
                বাং
            </div>
        </button>
    );
}
