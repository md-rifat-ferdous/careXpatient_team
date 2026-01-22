"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface PendingTest {
    testId: string;
    testType: string;
    status: string;
    createdAt: string;
    patientId: string;
    patientName: string;
    patientEmail: string;
}

export default function ReportUploadPage() {
    const router = useRouter();
    const [dragActive, setDragActive] = useState(false);
    const [pendingTests, setPendingTests] = useState<PendingTest[]>([]);
    const [selectedTest, setSelectedTest] = useState<PendingTest | null>(null);
    const [uploadedFile, setUploadedFile] = useState<File | null>(null);
    const [remarks, setRemarks] = useState("");
    const [notifyPatient, setNotifyPatient] = useState(true);
    const [shareWithDoctor, setShareWithDoctor] = useState(true);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        fetchPendingTests();
    }, []);

    const fetchPendingTests = async () => {
        try {
            const res = await fetch("/api/lab/pending-uploads");
            const data = await res.json();
            setPendingTests(data.tests || []);
            if (data.tests && data.tests.length > 0) {
                setSelectedTest(data.tests[0]);
            }
        } catch (error) {
            console.error("Error fetching pending tests:", error);
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type === "application/pdf") {
            setUploadedFile(file);
        } else {
            alert("Please upload a PDF file");
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setDragActive(false);
        const file = e.dataTransfer.files[0];
        if (file && file.type === "application/pdf") {
            setUploadedFile(file);
        } else {
            alert("Please upload a PDF file");
        }
    };

    const handlePublish = async () => {
        if (!selectedTest || !uploadedFile) {
            alert("Please select a test and upload a report");
            return;
        }

        setUploading(true);
        try {
            // First, upload the file
            const formData = new FormData();
            formData.append("file", uploadedFile);
            formData.append("testId", selectedTest.testId);

            const uploadRes = await fetch("/api/lab/upload-file", {
                method: "POST",
                body: formData,
            });

            if (!uploadRes.ok) {
                alert("Failed to upload file");
                return;
            }

            const { url: reportUrl } = await uploadRes.json();

            // Then, update the test record
            const res = await fetch("/api/lab/upload-report", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    testId: selectedTest.testId,
                    reportUrl,
                    remarks,
                }),
            });

            if (res.ok) {
                alert("Report uploaded successfully!");
                setUploadedFile(null);
                setRemarks("");
                setSelectedTest(null);
                fetchPendingTests();
                router.refresh();
            } else {
                alert("Failed to upload report");
            }
        } catch (error) {
            console.error("Error uploading report:", error);
            alert("Error uploading report");
        } finally {
            setUploading(false);
        }
    };

    const getInitials = (name: string) => {
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <div className="flex flex-col gap-8 pb-20">
            <div className="flex flex-col gap-2">
                <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">Upload Lab Report</h1>
                <p className="text-slate-500 dark:text-slate-400 font-medium text-lg">Finalize tests and notify patients by uploading digital reports.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-sm space-y-8">
                        {/* Target Patient Selection */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-black">1. Select Patient to Upload Lab Test Result</h3>
                            
                            {pendingTests.length === 0 ? (
                                <div className="p-6 bg-slate-50 dark:bg-slate-900/50 rounded-3xl border border-slate-100 dark:border-slate-800/50 text-center">
                                    <p className="text-slate-400 font-bold">No tests ready for upload</p>
                                </div>
                            ) : (
                                <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                                    {pendingTests.map((test) => (
                                        <button
                                            key={test.testId}
                                            onClick={() => setSelectedTest(test)}
                                            className={`w-full p-5 rounded-2xl border-2 transition-all text-left ${
                                                selectedTest?.testId === test.testId
                                                    ? "border-blue-500 bg-blue-50 dark:bg-blue-500/10 shadow-lg shadow-blue-500/10"
                                                    : "border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600 bg-white dark:bg-slate-800/50"
                                            }`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={`size-14 rounded-xl flex items-center justify-center text-lg font-black shadow-md ${
                                                    selectedTest?.testId === test.testId 
                                                        ? "bg-blue-500 text-white shadow-blue-500/30" 
                                                        : "bg-gradient-to-br from-blue-400 to-blue-600 text-white"
                                                }`}>
                                                    {getInitials(test.patientName)}
                                                </div>
                                                <div className="flex-1">
                                                    <h5 className="font-black text-base text-slate-900 dark:text-white mb-1">
                                                        {test.patientName}
                                                    </h5>
                                                    <p className="text-xs font-bold text-blue-600 dark:text-blue-400 mb-1">
                                                        {test.testType}
                                                    </p>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                                        Test ID: #{test.testId.slice(0, 8)} • {new Date(test.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                                    </p>
                                                </div>
                                                {selectedTest?.testId === test.testId && (
                                                    <div className="size-6 rounded-full bg-blue-500 flex items-center justify-center">
                                                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                        </svg>
                                                    </div>
                                                )}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Upload Section */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-black">2. Upload Result File (PDF)</h3>
                            <div
                                onDragOver={(e) => { e.preventDefault(); setDragActive(true); }}
                                onDragLeave={() => setDragActive(false)}
                                onDrop={handleDrop}
                                className={`h-64 rounded-[2rem] border-4 border-dashed transition-all flex flex-col items-center justify-center gap-4 cursor-pointer ${
                                    dragActive ? "border-primary bg-primary/5" : "border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50"
                                }`}
                            >
                                <input
                                    type="file"
                                    accept="application/pdf"
                                    onChange={handleFileSelect}
                                    className="hidden"
                                    id="file-upload"
                                />
                                <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-4">
                                    <div className="size-16 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-300 shadow-sm">
                                        <span className="material-symbols-outlined text-3xl">cloud_upload</span>
                                    </div>
                                    <div className="text-center">
                                        {uploadedFile ? (
                                            <>
                                                <p className="text-sm font-black text-green-600">✓ {uploadedFile.name}</p>
                                                <p className="text-xs font-bold text-slate-400 mt-1">Click to change file</p>
                                            </>
                                        ) : (
                                            <>
                                                <p className="text-sm font-black text-text-main dark:text-white">Drag & drop report here</p>
                                                <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">or click to browse</p>
                                            </>
                                        )}
                                    </div>
                                </label>
                            </div>
                        </div>

                        {/* Remarks Area */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-black">3. Technician Remarks</h3>
                            <textarea 
                                rows={4} 
                                value={remarks}
                                onChange={(e) => setRemarks(e.target.value)}
                                className="w-full p-6 bg-slate-50/50 dark:bg-slate-900/50 border border-slate-100 dark:border-slate-800 rounded-3xl outline-none focus:ring-4 focus:ring-primary/5 focus:border-primary transition-all text-sm font-bold placeholder:text-slate-300 resize-none" 
                                placeholder="Any specific findings or notes for the doctor..." 
                            />
                        </div>
                    </div>
                </div>

                {/* Action Sidebar */}
                <div className="lg:col-span-1">
                    <div className="sticky top-24 space-y-6">
                        <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] p-10 border border-slate-100 dark:border-slate-800 shadow-sm border-t-4 border-t-blue-500">
                            <h4 className="text-lg font-black mb-6">Finalize Report</h4>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Notify Patient</span>
                                    <button 
                                        onClick={() => setNotifyPatient(!notifyPatient)}
                                        className={`relative w-12 h-7 rounded-full transition-colors ${notifyPatient ? "bg-primary" : "bg-slate-300"}`}
                                    >
                                        <div className={`absolute top-1 size-5 bg-white rounded-full shadow-sm transition-all ${notifyPatient ? "right-1" : "left-1"}`}></div>
                                    </button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Share with Doctor</span>
                                    <button 
                                        onClick={() => setShareWithDoctor(!shareWithDoctor)}
                                        className={`relative w-12 h-7 rounded-full transition-colors ${shareWithDoctor ? "bg-primary" : "bg-slate-300"}`}
                                    >
                                        <div className={`absolute top-1 size-5 bg-white rounded-full shadow-sm transition-all ${shareWithDoctor ? "right-1" : "left-1"}`}></div>
                                    </button>
                                </div>

                                <div className="pt-8 space-y-4">
                                    <button 
                                        onClick={handlePublish}
                                        disabled={!selectedTest || !uploadedFile || uploading}
                                        className="w-full py-4 rounded-2xl bg-blue-500 text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:bg-blue-600 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {uploading ? "Publishing..." : "Publish Report"}
                                    </button>
                                    <button 
                                        onClick={() => {
                                            setUploadedFile(null);
                                            setRemarks("");
                                        }}
                                        className="w-full py-4 rounded-2xl bg-slate-50 dark:bg-slate-800 text-slate-500 text-xs font-black uppercase tracking-widest hover:bg-slate-100 transition-all"
                                    >
                                        Discard
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
