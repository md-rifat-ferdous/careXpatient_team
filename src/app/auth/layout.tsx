export default function AuthLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="relative flex min-h-screen w-full items-center justify-center p-4">
            {/* Background elements from UI kit */}
            <div className="absolute inset-0 z-0 bg-gradient-to-br from-blue-50 via-[#eef6ff] to-blue-100 dark:from-slate-900 dark:via-[#1e293b] dark:to-slate-900"></div>
            <div className="absolute top-[-10%] right-[-5%] h-96 w-96 rounded-full bg-primary/5 blur-3xl"></div>
            <div className="absolute bottom-[-10%] left-[-5%] h-96 w-96 rounded-full bg-blue-400/5 blur-3xl"></div>

            <div className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] dark:bg-[#1a2230] lg:flex-row lg:h-[650px] dark:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)]">
                {/* Sidebar Info */}
                <div className="relative hidden w-[320px] flex-col justify-between bg-primary p-10 text-white lg:flex shrink-0 overflow-hidden">
                    <div className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
                    <div className="absolute -bottom-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>

                    <div className="relative z-10 flex flex-col gap-12">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-md">
                                <span className="material-symbols-outlined text-2xl">local_hospital</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight">careXpatient</span>
                        </div>

                        {/* Steps - These could be dynamic based on current child */}
                        <div className="flex flex-col gap-0 pl-1">
                            <div className="relative flex gap-4 pb-10">
                                <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-primary shadow-lg ring-4 ring-white/20">
                                    1
                                </div>
                                <div className="flex flex-col pt-1">
                                    <span className="text-sm font-bold text-white">Select Role</span>
                                    <span className="text-xs text-blue-100/80">Identify your profile type</span>
                                </div>
                                <div className="absolute left-[15px] top-8 h-full w-[2px] bg-white/20"></div>
                            </div>

                            <div className="relative flex gap-4 pb-10 opacity-60">
                                <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-white/40 bg-transparent text-sm font-medium text-white">
                                    2
                                </div>
                                <div className="flex flex-col pt-1">
                                    <span className="text-sm font-semibold text-white">Basic Info</span>
                                    <span className="text-xs text-blue-100/80">Personal details</span>
                                </div>
                                <div className="absolute left-[15px] top-8 h-full w-[2px] bg-white/20"></div>
                            </div>

                            <div className="relative flex gap-4 opacity-60">
                                <div className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-white/40 bg-transparent text-sm font-medium text-white">
                                    3
                                </div>
                                <div className="flex flex-col pt-1">
                                    <span className="text-sm font-semibold text-white">Verification</span>
                                    <span className="text-xs text-blue-100/80">Secure OTP check</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative z-10 mt-auto space-y-4">
                        <div className="flex items-start gap-3 rounded-xl bg-white/10 p-4 backdrop-blur-md border border-white/10">
                            <span className="material-symbols-outlined text-green-300 mt-0.5">verified_user</span>
                            <div>
                                <p className="text-sm font-bold text-white">DGHS Compliant</p>
                                <p className="text-[11px] leading-tight text-blue-100/80 mt-1">
                                    Follows all Bangladesh digital health standards and guidelines.
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] text-blue-100/70 justify-center">
                            <span className="material-symbols-outlined text-sm">lock</span>
                            <span>256-bit End-to-End Encryption</span>
                        </div>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="flex flex-1 flex-col overflow-y-auto bg-white p-6 sm:p-8 md:p-12 dark:bg-[#1a2230]">
                    {children}
                </div>
            </div>
        </div>
    );
}
