"use client";

import { useEffect, useState, useRef } from "react";
import { useParams, useRouter } from "next/navigation";

export default function VideoConsultationRoom() {
    const params = useParams();
    const router = useRouter();
    const [isJoined, setIsJoined] = useState(false);
    const [micOn, setMicOn] = useState(true);
    const [videoOn, setVideoOn] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    // In a real app, Agora logic would go here
    // const client = useRef<IAgoraRTCClient | null>(null);

    useEffect(() => {
        // Simulate joining after 1 second
        const timer = setTimeout(() => setIsJoined(true), 1500);
        return () => clearTimeout(timer);
    }, []);

    const handleEndCall = () => {
        if (confirm("Are you sure you want to end this consultation?")) {
            router.push("/patient/dashboard");
        }
    };

    return (
        <div className="fixed inset-0 bg-[#0f172a] text-white flex flex-col z-[100] overflow-hidden">
            {/* Header */}
            <header className="h-20 border-b border-white/10 px-8 flex items-center justify-between shrink-0 bg-[#0f172a]/80 backdrop-blur-xl relative z-10">
                <div className="flex items-center gap-4">
                    <div className="bg-primary/20 p-2 rounded-xl text-primary">
                        <span className="material-symbols-outlined text-2xl">video_chat</span>
                    </div>
                    <div>
                        <h2 className="text-sm font-black uppercase tracking-widest text-slate-400">Consultation Room</h2>
                        <p className="font-bold flex items-center gap-2">
                            Dr. Sarah Khan <span className="size-1.5 bg-green-500 rounded-full animate-pulse"></span>
                            <span className="text-[10px] text-slate-500">Live</span>
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <div className="hidden md:flex flex-col items-end">
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Duration</span>
                        <span className="font-mono text-sm">12:45</span>
                    </div>
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className={`size-12 rounded-2xl flex items-center justify-center transition-all ${isSidebarOpen ? 'bg-primary text-white shadow-lg shadow-blue-500/20' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}>
                        <span className="material-symbols-outlined">chat_bubble</span>
                    </button>
                </div>
            </header>

            {/* Main Area */}
            <div className="flex-1 flex overflow-hidden relative">
                {/* Video Canvas */}
                <div className="flex-1 p-6 flex flex-col gap-6 overflow-hidden">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Doctor Video (Mock) */}
                        <div className="bg-slate-900 rounded-[2.5rem] relative overflow-hidden shadow-2xl group border border-white/5">
                            {!isJoined ? (
                                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-slate-900 z-10">
                                    <div className="size-20 rounded-full bg-primary/20 flex items-center justify-center animate-bounce">
                                        <span className="material-symbols-outlined text-4xl text-primary">diversity_1</span>
                                    </div>
                                    <p className="text-xs font-black uppercase tracking-widest text-slate-400 animate-pulse">Connecting to Specialist...</p>
                                </div>
                            ) : (
                                <img src="https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=800" className="size-full object-cover" alt="Doctor" />
                            )}
                            <div className="absolute bottom-6 left-6 flex items-center gap-3 px-4 py-2 bg-black/40 backdrop-blur-md rounded-xl border border-white/10">
                                <span className="text-[10px] font-black uppercase tracking-widest">Dr. Sarah Khan</span>
                                <span className="material-symbols-outlined text-sm text-green-500">mic</span>
                            </div>
                        </div>

                        {/* Patient Video (Mock) */}
                        <div className="bg-slate-900 rounded-[2.5rem] relative overflow-hidden shadow-2xl group border border-white/5">
                            <div className="size-full bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center">
                                <div className="size-32 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-4xl font-black text-slate-500">
                                    MK
                                </div>
                            </div>
                            <div className="absolute bottom-6 left-6 flex items-center gap-3 px-4 py-2 bg-black/40 backdrop-blur-md rounded-xl border border-white/10">
                                <span className="text-[10px] font-black uppercase tracking-widest">You (Morshed)</span>
                                <span className="material-symbols-outlined text-sm text-primary">{micOn ? 'mic' : 'mic_off'}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar (Chat/Notes) */}
                {isSidebarOpen && (
                    <aside className="w-96 border-l border-white/10 bg-[#0f172a] shrink-0 flex flex-col overflow-hidden animate-slide-in-right">
                        <div className="p-6 border-b border-white/10 flex gap-4">
                            <button className="flex-1 py-3 rounded-xl bg-primary text-white text-[10px] font-black uppercase tracking-widest">Chat</button>
                            <button className="flex-1 py-3 rounded-xl bg-white/5 text-slate-400 text-[10px] font-black uppercase tracking-widest hover:bg-white/10">Notes</button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            <div className="flex flex-col gap-2">
                                <div className="px-4 py-3 bg-white/5 rounded-2xl rounded-tl-none border border-white/5 max-w-[80%]">
                                    <p className="text-sm">Hello Morshed, I&apos;ve reviewed your reports. How are you feeling today?</p>
                                </div>
                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">Dr. Sarah • 10:45 AM</span>
                            </div>
                            <div className="flex flex-col gap-2 items-end">
                                <div className="px-4 py-3 bg-primary/20 rounded-2xl rounded-tr-none border border-primary/20 max-w-[80%]">
                                    <p className="text-sm text-blue-100">Better than yesterday, but still having slight chest pain.</p>
                                </div>
                                <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest mr-1">You • 10:46 AM</span>
                            </div>
                        </div>

                        <div className="p-6 border-t border-white/10">
                            <div className="relative group">
                                <input className="w-full h-14 pl-6 pr-14 bg-white/5 border border-white/10 rounded-2xl outline-none focus:border-primary transition-all text-sm font-medium" placeholder="Send a message..." />
                                <button className="absolute right-2 top-2 size-10 bg-primary text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20 hover:scale-[0.95] transition-transform">
                                    <span className="material-symbols-outlined">send</span>
                                </button>
                            </div>
                        </div>
                    </aside>
                )}
            </div>

            {/* Controls Footer */}
            <footer className="h-28 border-t border-white/10 px-8 flex items-center justify-center shrink-0 bg-[#0f172a]/80 backdrop-blur-xl relative z-10">
                <div className="flex items-center gap-6">
                    <ControlBtn icon={micOn ? "mic" : "mic_off"} active={micOn} onClick={() => setMicOn(!micOn)} />
                    <ControlBtn icon={videoOn ? "videocam" : "videocam_off"} active={videoOn} onClick={() => setVideoOn(!videoOn)} />
                    <ControlBtn icon="screen_share" active={false} />
                    <div className="w-px h-10 bg-white/10 mx-6"></div>
                    <button
                        onClick={handleEndCall}
                        className="h-14 px-10 bg-red-500 hover:bg-red-600 text-white rounded-[1.5rem] flex items-center gap-2 font-black uppercase text-xs tracking-widest shadow-xl shadow-red-500/20 active:scale-[0.95] transition-all">
                        <span className="material-symbols-outlined">call_end</span>
                        End Call
                    </button>
                </div>
            </footer>
        </div>
    );
}

function ControlBtn({ icon, active, onClick }: { icon: string; active: boolean; onClick?: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`size-14 rounded-2xl flex items-center justify-center transition-all border ${active
                ? "bg-white/5 text-white border-white/10 hover:bg-white/10"
                : "bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20"
                }`}
        >
            <span className="material-symbols-outlined text-2xl">{icon}</span>
        </button>
    );
}
