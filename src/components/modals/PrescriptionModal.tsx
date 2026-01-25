"use client";

import { useState } from "react";

interface Medicine {
  name: string;
  dosage: string;
  frequency: string;
  duration: string;
}

interface PrescriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (medicines: Medicine[], instructions: string) => Promise<void>;
  patientName: string;
  appointmentDate: string;
  symptoms: string;
  isLoading?: boolean;
}

export function PrescriptionModal({
  isOpen,
  onClose,
  onSubmit,
  patientName,
  appointmentDate,
  symptoms,
  isLoading = false,
}: PrescriptionModalProps) {
  const [medicines, setMedicines] = useState<Medicine[]>([
    { name: "", dosage: "", frequency: "", duration: "" },
  ]);
  const [instructions, setInstructions] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleAddMedicine = () => {
    setMedicines([...medicines, { name: "", dosage: "", frequency: "", duration: "" }]);
  };

  const handleRemoveMedicine = (index: number) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  const handleMedicineChange = (index: number, field: keyof Medicine, value: string) => {
    const newMedicines = [...medicines];
    newMedicines[index][field] = value;
    setMedicines(newMedicines);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (medicines.length === 0) {
      newErrors.medicines = "At least one medicine is required";
    }

    medicines.forEach((med, index) => {
      if (!med.name.trim()) {
        newErrors[`medicine_${index}_name`] = "Medicine name is required";
      }
      if (!med.dosage.trim()) {
        newErrors[`medicine_${index}_dosage`] = "Dosage is required";
      }
      if (!med.frequency.trim()) {
        newErrors[`medicine_${index}_frequency`] = "Frequency is required";
      }
      if (!med.duration.trim()) {
        newErrors[`medicine_${index}_duration`] = "Duration is required";
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    await onSubmit(medicines, instructions);
    resetForm();
  };

  const resetForm = () => {
    setMedicines([{ name: "", dosage: "", frequency: "", duration: "" }]);
    setInstructions("");
    setErrors({});
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white dark:bg-[#1a2636] rounded-[2rem] shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto mx-4">
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-[#1a2636] border-b border-slate-100 dark:border-slate-800 p-6 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-text-main dark:text-white">New Prescription</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Create a medical prescription for {patientName}</p>
          </div>
          <button
            onClick={handleClose}
            disabled={isLoading}
            className="size-10 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-400 transition-colors disabled:opacity-50"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Consultation Info */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 rounded-xl p-4 space-y-2">
            <div className="flex items-start gap-3">
              <span className="material-symbols-outlined text-blue-600 mt-0.5">info</span>
              <div>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">
                  <span className="font-black text-slate-900 dark:text-white">Date:</span> {new Date(appointmentDate).toLocaleDateString()}
                </p>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mt-1">
                  <span className="font-black text-slate-900 dark:text-white">Symptoms:</span> {symptoms || "Not specified"}
                </p>
              </div>
            </div>
          </div>

          {/* Medicines Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="block text-sm font-black uppercase tracking-widest text-slate-700 dark:text-slate-300">
                Medicines
              </label>
              <button
                onClick={handleAddMedicine}
                disabled={isLoading}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary text-xs font-bold transition-colors disabled:opacity-50"
              >
                <span className="material-symbols-outlined text-[16px]">add</span>
                Add Medicine
              </button>
            </div>

            {errors.medicines && (
              <p className="text-xs text-red-600 dark:text-red-400 font-bold">{errors.medicines}</p>
            )}

            <div className="space-y-3">
              {medicines.map((medicine, index) => (
                <div
                  key={index}
                  className="border border-slate-200 dark:border-slate-700 rounded-xl p-4 space-y-3 hover:border-slate-300 dark:hover:border-slate-600 transition-colors"
                >
                  <div className="flex justify-between items-start gap-2">
                    <span className="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-md">
                      #{index + 1}
                    </span>
                    {medicines.length > 1 && (
                      <button
                        onClick={() => handleRemoveMedicine(index)}
                        disabled={isLoading}
                        className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 p-1.5 rounded-lg transition-colors disabled:opacity-50"
                        title="Remove medicine"
                      >
                        <span className="material-symbols-outlined text-[20px]">delete</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Medicine Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Medicine Name
                      </label>
                      <input
                        type="text"
                        value={medicine.name}
                        onChange={(e) => handleMedicineChange(index, "name", e.target.value)}
                        disabled={isLoading}
                        placeholder="e.g., Paracetamol"
                        className={`w-full px-3 py-2.5 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 transition-colors disabled:opacity-50 ${
                          errors[`medicine_${index}_name`]
                            ? "border-red-500 focus:ring-red-500/50"
                            : "border-slate-200 dark:border-slate-700 focus:ring-primary/50"
                        } focus:outline-none focus:ring-4 focus:border-transparent`}
                      />
                      {errors[`medicine_${index}_name`] && (
                        <p className="text-xs text-red-600 dark:text-red-400 font-bold mt-1">
                          {errors[`medicine_${index}_name`]}
                        </p>
                      )}
                    </div>

                    {/* Dosage */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Dosage
                      </label>
                      <input
                        type="text"
                        value={medicine.dosage}
                        onChange={(e) => handleMedicineChange(index, "dosage", e.target.value)}
                        disabled={isLoading}
                        placeholder="e.g., 500mg"
                        className={`w-full px-3 py-2.5 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 transition-colors disabled:opacity-50 ${
                          errors[`medicine_${index}_dosage`]
                            ? "border-red-500 focus:ring-red-500/50"
                            : "border-slate-200 dark:border-slate-700 focus:ring-primary/50"
                        } focus:outline-none focus:ring-4 focus:border-transparent`}
                      />
                      {errors[`medicine_${index}_dosage`] && (
                        <p className="text-xs text-red-600 dark:text-red-400 font-bold mt-1">
                          {errors[`medicine_${index}_dosage`]}
                        </p>
                      )}
                    </div>

                    {/* Frequency */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Frequency
                      </label>
                      <select
                        value={medicine.frequency}
                        onChange={(e) => handleMedicineChange(index, "frequency", e.target.value)}
                        disabled={isLoading}
                        className={`w-full px-3 py-2.5 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors disabled:opacity-50 ${
                          errors[`medicine_${index}_frequency`]
                            ? "border-red-500 focus:ring-red-500/50"
                            : "border-slate-200 dark:border-slate-700 focus:ring-primary/50"
                        } focus:outline-none focus:ring-4 focus:border-transparent`}
                      >
                        <option value="">Select frequency...</option>
                        <option value="Once daily">Once daily</option>
                        <option value="Twice daily">Twice daily</option>
                        <option value="Thrice daily">Thrice daily</option>
                        <option value="Every 4 hours">Every 4 hours</option>
                        <option value="Every 6 hours">Every 6 hours</option>
                        <option value="Every 8 hours">Every 8 hours</option>
                        <option value="As needed">As needed</option>
                      </select>
                      {errors[`medicine_${index}_frequency`] && (
                        <p className="text-xs text-red-600 dark:text-red-400 font-bold mt-1">
                          {errors[`medicine_${index}_frequency`]}
                        </p>
                      )}
                    </div>

                    {/* Duration */}
                    <div>
                      <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wide">
                        Duration
                      </label>
                      <input
                        type="text"
                        value={medicine.duration}
                        onChange={(e) => handleMedicineChange(index, "duration", e.target.value)}
                        disabled={isLoading}
                        placeholder="e.g., 7 days"
                        className={`w-full px-3 py-2.5 rounded-lg border bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 transition-colors disabled:opacity-50 ${
                          errors[`medicine_${index}_duration`]
                            ? "border-red-500 focus:ring-red-500/50"
                            : "border-slate-200 dark:border-slate-700 focus:ring-primary/50"
                        } focus:outline-none focus:ring-4 focus:border-transparent`}
                      />
                      {errors[`medicine_${index}_duration`] && (
                        <p className="text-xs text-red-600 dark:text-red-400 font-bold mt-1">
                          {errors[`medicine_${index}_duration`]}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions Section */}
          <div>
            <label className="block text-sm font-black uppercase tracking-widest text-slate-700 dark:text-slate-300 mb-2">
              Additional Instructions
            </label>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              disabled={isLoading}
              placeholder="e.g., Take with food, avoid dairy products, drink plenty of water..."
              className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-primary/50 focus:border-transparent transition-colors disabled:opacity-50 resize-none"
              rows={4}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-white dark:bg-[#1a2636] border-t border-slate-100 dark:border-slate-800 p-6 flex gap-3 justify-end">
          <button
            onClick={handleClose}
            disabled={isLoading}
            className="px-6 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-600 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isLoading && <span className="material-symbols-outlined animate-spin text-[20px]">hourglass_empty</span>}
            {isLoading ? "Creating..." : "Create Prescription"}
          </button>
        </div>
      </div>
    </div>
  );
}
