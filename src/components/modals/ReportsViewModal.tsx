"use client";

import { useState, useEffect } from "react";

interface Consultation {
  id: string;
  doctorName: string;
  appointmentDate: string;
  symptoms: string;
  prescription: {
    medicines: Array<{
      name: string;
      dosage: string;
      frequency: string;
      duration: string;
    }>;
    instructions: string;
    createdAt: string;
  } | null;
}

interface LabTest {
  id: string;
  testName: string;
  testDate: string;
  status: string;
  result: string | null;
  reportUrl: string | null;
  remarks: string | null;
  price: number;
  createdAt: string;
}

interface ReportsViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientName: string;
  patientId: string;
}

export function ReportsViewModal({
  isOpen,
  onClose,
  patientName,
  patientId,
}: ReportsViewModalProps) {
  const [activeTab, setActiveTab] = useState<"consultations" | "lab-tests">("consultations");
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [labTests, setLabTests] = useState<LabTest[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isOpen && patientId) {
      fetchReports();
    }
  }, [isOpen, patientId]);

  const fetchReports = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`/api/patient/reports?patientId=${patientId}`);
      const data = await res.json();

      if (res.ok) {
        setConsultations(data.consultations || []);
        setLabTests(data.tests || []);
      } else {
        setError(data.error || "Failed to fetch reports");
      }
    } catch (err) {
      setError("Error fetching reports. Please try again.");
      console.error("Fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED":
        return "bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-900/50";
      case "PROCESSING":
        return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-900/50";
      case "IN_LAB":
        return "bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-400 dark:border-yellow-900/50";
      case "COLLECTED":
        return "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-900/50";
      case "PENDING":
        return "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-900/20 dark:text-slate-400 dark:border-slate-800";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-900/20 dark:text-slate-400 dark:border-slate-800";
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto mx-4 flex flex-col">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-[#1a2636] border-b border-slate-100 dark:border-slate-800 p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-text-main dark:text-white">Patient Records</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Medical history and consultations for {patientName}</p>
          </div>
          <button
            onClick={onClose}
            className="size-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-slate-100 dark:border-slate-800 px-6 pt-4">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab("consultations")}
              className={`px-4 py-2 text-sm font-black uppercase tracking-widest border-b-2 transition-colors ${
                activeTab === "consultations"
                  ? "border-primary text-primary"
                  : "border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              }`}
            >
              Consultations
            </button>
            <button
              onClick={() => setActiveTab("lab-tests")}
              className={`px-4 py-2 text-sm font-black uppercase tracking-widest border-b-2 transition-colors ${
                activeTab === "lab-tests"
                  ? "border-primary text-primary"
                  : "border-transparent text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              }`}
            >
              Lab Tests
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <span className="material-symbols-outlined text-4xl text-slate-300 animate-spin mb-4 block">hourglass_empty</span>
                <p className="text-slate-500 font-bold">Loading records...</p>
              </div>
            </div>
          ) : error ? (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-900/50 rounded-xl p-4 text-red-700 dark:text-red-400 font-bold">
              {error}
            </div>
          ) : activeTab === "consultations" ? (
            <div className="space-y-4">
              {consultations.length === 0 ? (
                <div className="text-center py-12">
                  <span className="material-symbols-outlined text-4xl text-slate-300 mb-4 block">folder_open</span>
                  <p className="text-slate-500 font-bold">No consultation records found</p>
                </div>
              ) : (
                consultations.map((consultation) => (
                  <div
                    key={consultation.id}
                    className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="flex-1">
                        <p className="font-bold text-slate-900 dark:text-white">Dr. {consultation.doctorName}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {new Date(consultation.appointmentDate).toLocaleDateString()} • {new Date(consultation.appointmentDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </p>
                      </div>
                    </div>

                    {consultation.symptoms && (
                      <div className="mb-3 p-2.5 bg-slate-50 dark:bg-slate-900/50 rounded-lg">
                        <p className="text-xs font-bold text-slate-600 dark:text-slate-400 mb-1">Symptoms</p>
                        <p className="text-sm text-slate-700 dark:text-slate-300">{consultation.symptoms}</p>
                      </div>
                    )}

                    {consultation.prescription ? (
                      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 rounded-lg p-3">
                        <p className="text-xs font-black text-blue-700 dark:text-blue-400 uppercase tracking-widest mb-2">Prescription</p>
                        <div className="space-y-2">
                          {consultation.prescription.medicines.map((med, idx) => (
                            <div key={idx} className="flex items-start gap-2 text-sm">
                              <span className="font-bold text-blue-600 dark:text-blue-400 mt-0.5">•</span>
                              <div>
                                <p className="font-bold text-slate-800 dark:text-slate-100">{med.name}</p>
                                <p className="text-xs text-slate-600 dark:text-slate-400">
                                  {med.dosage} • {med.frequency} • {med.duration}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                        {consultation.prescription.instructions && (
                          <div className="mt-2.5 pt-2.5 border-t border-blue-100 dark:border-blue-900/50">
                            <p className="text-xs font-bold text-blue-700 dark:text-blue-400 mb-1">Instructions</p>
                            <p className="text-sm text-slate-700 dark:text-slate-300">{consultation.prescription.instructions}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="bg-slate-50 dark:bg-slate-900/50 border border-dashed border-slate-200 dark:border-slate-700 rounded-lg p-3 text-center">
                        <p className="text-xs text-slate-500 dark:text-slate-400 font-bold">No prescription issued</p>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {labTests.length === 0 ? (
                <div className="text-center py-12">
                  <span className="material-symbols-outlined text-4xl text-slate-300 mb-4 block">biotech</span>
                  <p className="text-slate-500 font-bold">No lab tests found</p>
                </div>
              ) : (
                labTests.map((test) => (
                  <div
                    key={test.id}
                    className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <p className="font-bold text-slate-900 dark:text-white">{test.testName}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          {new Date(test.testDate).toLocaleDateString()} • ৳{test.price}
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase tracking-widest border ${getStatusColor(
                          test.status
                        )}`}
                      >
                        {test.status}
                      </span>
                    </div>

                    {test.remarks && (
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2 bg-slate-50 dark:bg-slate-900/50 p-2 rounded">
                        {test.remarks}
                      </p>
                    )}

                    {test.reportUrl && (
                      <a
                        href={test.reportUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-primary hover:underline font-bold text-sm mt-2"
                      >
                        <span className="material-symbols-outlined text-[16px]">download</span>
                        Download Report
                      </a>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 dark:border-slate-800 p-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-600 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
