"use client";

import { useState, useEffect } from "react";
import { PrescriptionModal } from "@/components/modals/PrescriptionModal";
import { ReportsViewModal } from "@/components/modals/ReportsViewModal";

interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

interface Patient {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: string;
  bloodGroup: string;
  address: string;
  recordCount: number;
  appointments: Array<{
    id: string;
    appointmentDate: string;
    appointmentType: string;
    status: string;
    symptoms: string;
    hasPrescription: boolean;
    prescriptionId: string;
  }>;
}

interface Toast {
  id: string;
  message: string;
  type: "success" | "error" | "info";
}

export default function PatientRecordsPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Modal states
  const [reportsModalOpen, setReportsModalOpen] = useState(false);
  const [prescriptionModalOpen, setPrescriptionModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [prescriptionLoading, setPrescriptionLoading] = useState(false);

  const showToast = (message: string, type: "success" | "error" | "info" = "info") => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/doctor/patients");
      const data = await res.json();

      if (res.ok) {
        setPatients(data);
      } else {
        showToast(data.error || "Failed to load patients", "error");
      }
    } catch (error) {
      console.error("Error fetching patients:", error);
      showToast("Error loading patients", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleViewRecords = (patient: Patient) => {
    setSelectedPatient(patient);
    setReportsModalOpen(true);
  };

  const handleNewPrescription = (patient: Patient) => {
    // Get the most recent appointment
    const latestAppointment = patient.appointments[0];
    if (!latestAppointment) {
      showToast("No appointments found for this patient", "error");
      return;
    }

    if (latestAppointment.status !== "COMPLETED") {
      showToast("Can only write prescriptions for completed appointments", "error");
      return;
    }

    if (latestAppointment.hasPrescription) {
      showToast("A prescription already exists for this appointment", "error");
      return;
    }

    setSelectedPatient(patient);
    setSelectedAppointment(latestAppointment);
    setPrescriptionModalOpen(true);
  };

  const handlePrescriptionSubmit = async (medicines: Medicine[], instructions: string) => {
    if (!selectedPatient || !selectedAppointment) return;

    setPrescriptionLoading(true);
    try {
      const res = await fetch("/api/doctor/prescriptions/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: selectedPatient.id,
          appointmentId: selectedAppointment.id,
          medicines,
          instructions,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        showToast("Prescription created successfully!", "success");
        setPrescriptionModalOpen(false);
        setSelectedPatient(null);
        setSelectedAppointment(null);
        await fetchPatients();
      } else {
        showToast(data.error || "Failed to create prescription", "error");
      }
    } catch (error) {
      console.error("Error creating prescription:", error);
      showToast("Error creating prescription", "error");
    } finally {
      setPrescriptionLoading(false);
    }
  };

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8">
      {/* Toasts */}
      <div className="fixed top-4 right-4 z-40 space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`px-4 py-3 rounded-lg text-white font-bold text-sm animate-in fade-in slide-in-from-top-4 ${
              toast.type === "success"
                ? "bg-green-500"
                : toast.type === "error"
                ? "bg-red-500"
                : "bg-blue-500"
            }`}
          >
            {toast.message}
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-text-main dark:text-white">
            Patient Records
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2 text-lg max-w-2xl font-medium">
            Access and manage medical histories of your consulted patients.
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-[#1a2636] rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 dark:border-slate-800 flex justify-between items-center sm:flex-row flex-col gap-4">
          <div className="relative w-full sm:w-80 group">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">
              search
            </span>
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 bg-slate-50 dark:bg-slate-900 border-transparent rounded-2xl text-xs font-bold focus:ring-4 focus:ring-primary/5 focus:border-primary outline-none transition-all"
              placeholder="Search by name or email..."
            />
          </div>
          <button className="flex items-center gap-2 text-primary font-black uppercase text-[10px] tracking-widest hover:underline">
            <span className="material-symbols-outlined text-sm">filter_list</span>
            Sort: Recent
          </button>
        </div>

        {loading ? (
          <div className="p-20 text-center">
            <p className="text-slate-400 font-bold">Loading patients...</p>
          </div>
        ) : filteredPatients.length === 0 ? (
          <div className="p-20 text-center">
            <span className="material-symbols-outlined text-4xl text-slate-300 mb-4 block">
              person_search
            </span>
            <p className="text-slate-400 font-bold">
              {patients.length === 0 ? "No patients found" : "No matching patients"}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-50 dark:border-slate-800 text-[10px] uppercase font-black text-slate-400 tracking-widest">
                  <th className="px-8 py-6">Patient Name</th>
                  <th className="px-8 py-6">Age / Gender</th>
                  <th className="px-8 py-6">Blood Group</th>
                  <th className="px-8 py-6">Total Records</th>
                  <th className="px-8 py-6">Last Visit</th>
                  <th className="px-8 py-6">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                {filteredPatients.map((p) => {
                  const lastVisit = p.appointments[0];
                  return (
                    <tr key={p.id} className="group hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-3">
                          <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 font-black text-xs">
                            {p.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <p className="text-sm font-black text-text-main dark:text-white">
                              {p.name}
                            </p>
                            <p className="text-xs text-slate-400">{p.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-sm font-bold text-slate-500">
                          {p.age}yr / {p.gender}
                        </p>
                      </td>
                      <td className="px-8 py-6">
                        <p className="text-xs font-bold text-slate-500 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg w-fit">
                          {p.bloodGroup || "N/A"}
                        </p>
                      </td>
                      <td className="px-8 py-6 text-center">
                        <span className="px-3 py-1 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-[10px] font-bold text-slate-600">
                          {p.recordCount} Records
                        </span>
                      </td>
                      <td className="px-8 py-6">
                        <div>
                          <p className="text-sm font-black text-text-main dark:text-white">
                            {lastVisit
                              ? new Date(lastVisit.appointmentDate).toLocaleDateString()
                              : "—"}
                          </p>
                          <p className="text-[10px] font-bold text-primary uppercase tracking-widest">
                            {lastVisit ? lastVisit.appointmentType : "—"}
                          </p>
                        </div>
                      </td>
                      <td className="px-8 py-6">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleViewRecords(p)}
                            title="View Records"
                            className="size-10 rounded-xl bg-primary/5 text-primary hover:bg-primary hover:text-white flex items-center justify-center transition-all"
                          >
                            <span className="material-symbols-outlined text-lg">folder_open</span>
                          </button>
                          <button
                            onClick={() => handleNewPrescription(p)}
                            title="New Prescription"
                            className="size-10 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white flex items-center justify-center transition-all"
                          >
                            <span className="material-symbols-outlined text-lg">add_notes</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {!loading && filteredPatients.length > 0 && (
          <div className="p-8 border-t border-slate-50 dark:border-slate-800 flex justify-between items-center">
            <p className="text-xs font-bold text-slate-400 italic">
              Showing {filteredPatients.length} of {patients.length} patients
            </p>
          </div>
        )}
      </div>

      {/* Modals */}
      {selectedPatient && (
        <>
          <ReportsViewModal
            isOpen={reportsModalOpen}
            onClose={() => {
              setReportsModalOpen(false);
              setSelectedPatient(null);
            }}
            patientName={selectedPatient.name}
            patientId={selectedPatient.id}
          />

          <PrescriptionModal
            isOpen={prescriptionModalOpen}
            onClose={() => {
              setPrescriptionModalOpen(false);
              setSelectedPatient(null);
              setSelectedAppointment(null);
            }}
            onSubmit={handlePrescriptionSubmit}
            patientName={selectedPatient.name}
            appointmentDate={selectedAppointment?.appointmentDate || ""}
            symptoms={selectedAppointment?.symptoms || ""}
            isLoading={prescriptionLoading}
          />
        </>
      )}
    </div>
  );
}
