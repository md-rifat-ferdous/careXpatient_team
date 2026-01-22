"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    role: z.enum(["PATIENT", "DOCTOR", "LAB"]),
    phone: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function RegisterPage() {
    const [step, setStep] = useState(1);
    const [role, setRole] = useState<"PATIENT" | "DOCTOR" | "LAB">("PATIENT");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const form = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            email: "",
            password: "",
            role: "PATIENT",
            phone: "",
        },
    });

    const onSelectRole = (selectedRole: "PATIENT" | "DOCTOR" | "LAB") => {
        setRole(selectedRole);
        form.setValue("role", selectedRole);
    };

    const onSubmit = async (data: FormValues) => {
        setIsLoading(true);
        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            });

            const result = await response.json();

            if (!response.ok) {
                alert(result.message || "Registration failed");
                return;
            }

            setStep(3); // Success step
        } catch (error) {
            console.error(error);
            alert("Something went wrong");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-1 flex-col mx-auto w-full">
            <div className="flex w-full items-center justify-between lg:justify-end mb-8">
                <div className="lg:hidden flex items-center gap-2 text-primary font-bold">
                    <span className="material-symbols-outlined">local_hospital</span>
                    <span>careXpatient</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    Already a member?{" "}
                    <Link className="font-semibold text-primary hover:underline" href="/auth/login">
                        Log in
                    </Link>
                </p>
            </div>

            {step === 1 && (
                <div className="flex flex-col justify-center flex-1 max-w-2xl mx-auto w-full">
                    <div className="mb-10 text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-[#111318] dark:text-white">Let&apos;s get you started</h2>
                        <p className="mt-3 text-base text-slate-500 dark:text-slate-400">Choose the role that best describes you to begin the registration process.</p>
                    </div>

                    <div className="grid gap-5 md:grid-cols-3">
                        <RoleCard
                            selected={role === "PATIENT"}
                            onClick={() => onSelectRole("PATIENT")}
                            icon="personal_injury"
                            title="Patient"
                            description="Book appointments, find doctors, and access your medical history securely."
                            colorClass="bg-blue-100 text-primary"
                        />
                        <RoleCard
                            selected={role === "DOCTOR"}
                            onClick={() => onSelectRole("DOCTOR")}
                            icon="stethoscope"
                            title="Doctor"
                            description="Manage appointments, view patient records, and provide e-prescriptions."
                            colorClass="bg-emerald-100 text-emerald-600"
                        />
                        <RoleCard
                            selected={role === "LAB"}
                            onClick={() => onSelectRole("LAB")}
                            icon="biotech"
                            title="Lab / Center"
                            description="Manage test requests, upload reports, and track diagnostic history."
                            colorClass="bg-purple-100 text-purple-600"
                        />
                    </div>

                    <div className="mt-8 rounded-lg bg-blue-50 p-4 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800/30 flex gap-3 items-start">
                        <span className="material-symbols-outlined text-primary text-xl mt-0.5">info</span>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            Please ensure you select the correct role. Verification documents may be required for <strong>Doctors</strong> and <strong>Lab Centers</strong> in the subsequent steps compliant with DGHS.
                        </p>
                    </div>

                    <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6 dark:border-slate-700">
                        <button className="text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors" type="button">
                            Cancel
                        </button>
                        <button
                            onClick={() => setStep(2)}
                            className="flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-600 hover:shadow-blue-500/30 active:scale-[0.98]"
                        >
                            Continue
                            <span className="material-symbols-outlined text-lg">arrow_forward</span>
                        </button>
                    </div>
                </div>
            )}

            {step === 2 && (
                <div className="flex flex-col justify-center flex-1 max-w-md mx-auto w-full">
                    <div className="mb-8 text-center">
                        <h2 className="text-3xl font-bold text-[#111318] dark:text-white">Basic Information</h2>
                        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Complete your profile setup for {role.toLowerCase()} account.</p>
                    </div>

                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Full Name</label>
                            <input
                                {...form.register("name")}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-primary focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/50"
                                placeholder="Enter your full name"
                            />
                            {form.formState.errors.name && <p className="text-xs text-red-500">{form.formState.errors.name.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
                            <input
                                {...form.register("email")}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-primary focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/50"
                                placeholder="example@mail.com"
                            />
                            {form.formState.errors.email && <p className="text-xs text-red-500">{form.formState.errors.email.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Password</label>
                            <input
                                {...form.register("password")}
                                type="password"
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-primary focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/50"
                                placeholder="••••••••"
                            />
                            {form.formState.errors.password && <p className="text-xs text-red-500">{form.formState.errors.password.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Phone Number (Optional)</label>
                            <input
                                {...form.register("phone")}
                                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm transition-all focus:border-primary focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/50"
                                placeholder="+8801XXXXXXXXX"
                            />
                        </div>

                        <div className="flex items-center gap-2 pt-2">
                            <input type="checkbox" id="terms" required className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary" />
                            <label htmlFor="terms" className="text-xs text-slate-500">I agree to the <Link href="#" className="text-primary hover:underline">Terms & Conditions</Link></label>
                        </div>

                        <div className="mt-8 flex items-center justify-between pt-6">
                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="text-sm font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
                            >
                                Back
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex items-center gap-2 rounded-xl bg-primary px-8 py-3 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-600 hover:shadow-blue-500/30 active:scale-[0.98] disabled:opacity-50"
                            >
                                {isLoading ? "Creating..." : "Create Account"}
                                {!isLoading && <span className="material-symbols-outlined text-lg">arrow_forward</span>}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {step === 3 && (
                <div className="flex flex-col items-center justify-center flex-1 max-w-md mx-auto w-full text-center">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600 animate-bounce">
                        <span className="material-symbols-outlined text-5xl">check_circle</span>
                    </div>
                    <h2 className="text-3xl font-bold text-[#111318] dark:text-white">Registration Successful!</h2>
                    <p className="mt-4 text-base text-slate-500 dark:text-slate-400">
                        Welcome to careXpatient. Your account has been created successfully. You can now log in to access your dashboard.
                    </p>
                    <button
                        onClick={() => router.push("/auth/login")}
                        className="mt-8 w-full rounded-xl bg-primary py-4 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-all hover:bg-blue-600 hover:shadow-blue-500/30 active:scale-[0.98]"
                    >
                        Go to Login
                    </button>
                </div>
            )}
        </div>
    );
}

function RoleCard({
    selected,
    onClick,
    icon,
    title,
    description,
    colorClass
}: {
    selected: boolean;
    onClick: () => void;
    icon: string;
    title: string;
    description: string;
    colorClass: string;
}) {
    return (
        <div
            onClick={onClick}
            className={`group relative flex cursor-pointer flex-col rounded-2xl border-2 p-6 transition-all hover:shadow-lg ${selected
                ? "border-primary bg-blue-50 shadow-xl dark:bg-primary/10 dark:border-primary"
                : "border-slate-100 bg-slate-50 dark:border-slate-700 dark:bg-[#252e3e] hover:border-primary/40 hover:bg-blue-50/50"
                }`}
        >
            <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-full transition-transform group-hover:scale-110 ${colorClass}`}>
                <span className="material-symbols-outlined text-3xl">{icon}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {description}
            </p>
            {selected && (
                <div className="absolute top-4 right-4 text-primary transition-all scale-110">
                    <span className="material-symbols-outlined filled">check_circle</span>
                </div>
            )}
        </div>
    );
}
