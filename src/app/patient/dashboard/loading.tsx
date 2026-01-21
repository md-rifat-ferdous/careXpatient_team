export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
            <div className="relative size-20">
                <div className="absolute inset-0 border-4 border-primary/10 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-3xl animate-pulse">local_hospital</span>
                </div>
            </div>
            <div className="text-center">
                <p className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">careXpatient</p>
                <p className="text-xs font-bold text-slate-300 mt-2">Loading your medical dashboard...</p>
            </div>
        </div>
    );
}
