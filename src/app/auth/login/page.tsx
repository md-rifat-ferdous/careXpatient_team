"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const loginSchema = z.object({
    email: z.string().email("Invalid email address"),
    password: z.string().min(1, "Password is required"),
    role: z.enum(["PATIENT", "DOCTOR", "LAB"]),
});

type LoginValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
    const [role, setRole] = useState<"PATIENT" | "DOCTOR" | "LAB">("PATIENT");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const { register, handleSubmit, formState: { errors }, setValue } = useForm<LoginValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
            role: "PATIENT",
        },
    });

    const handleRoleChange = (selectedRole: "PATIENT" | "DOCTOR" | "LAB") => {
        setRole(selectedRole);
        setValue("role", selectedRole);
    };

    const onSubmit = async (data: LoginValues) => {
        setIsLoading(true);
        try {
            const result = await signIn("credentials", {
                redirect: false,
                email: data.email,
                password: data.password,
                role: data.role,
            });

            if (result?.error) {
                alert(result.error);
                return;
            }

            // Redirect based on role
            if (data.role === "PATIENT") router.push("/patient/dashboard");
            else if (data.role === "DOCTOR") router.push("/doctor/dashboard");
            else if (data.role === "LAB") router.push("/lab/dashboard");

        } catch (error) {
            console.error(error);
            alert("An error occurred during login");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative z-10 w-full max-w-[480px] mx-auto rounded-2xl bg-white dark:bg-[#1a2230] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] flex flex-col">
            <div className="flex flex-col items-center mb-8 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <span className="material-symbols-outlined text-3xl">local_hospital</span>
                </div>
                <h1 className="text-2xl font-bold tracking-tight text-[#111318] dark:text-white">careXpatient</h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Healthcare for everyone, everywhere.</p>
            </div>

            <div className="mb-6 text-center">
                <h2 className="text-lg font-semibold text-[#111318] dark:text-white">Welcome back</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">Enter your credentials to access your account</p>
            </div>

            <div className="mb-6">
                <div className="flex w-full items-center justify-center rounded-xl bg-slate-100 dark:bg-[#252e3e] p-1">
                    <button
                        onClick={() => handleRoleChange("PATIENT")}
                        className={`flex-1 flex h-9 items-center justify-center rounded-lg text-sm font-medium transition-all ${role === "PATIENT"
                            ? "bg-white text-primary shadow-sm dark:bg-primary dark:text-white"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-700"
                            }`}
                    >
                        Patient
                    </button>
                    <button
                        onClick={() => handleRoleChange("DOCTOR")}
                        className={`flex-1 flex h-9 items-center justify-center rounded-lg text-sm font-medium transition-all ${role === "DOCTOR"
                            ? "bg-white text-primary shadow-sm dark:bg-primary dark:text-white"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-700"
                            }`}
                    >
                        Doctor
                    </button>
                    <button
                        onClick={() => handleRoleChange("LAB")}
                        className={`flex-1 flex h-9 items-center justify-center rounded-lg text-sm font-medium transition-all ${role === "LAB"
                            ? "bg-white text-primary shadow-sm dark:bg-primary dark:text-white"
                            : "text-slate-500 dark:text-slate-400 hover:text-slate-700"
                            }`}
                    >
                        Lab
                    </button>
                </div>
            </div>

            {/* Role-Specific Demo Info */}
            <div className="mb-6 p-4 rounded-xl bg-primary/5 border border-primary/10">
                <div className="flex items-center gap-2 mb-1">
                    <span className="material-symbols-outlined text-[18px] text-primary">info</span>
                    <span className="text-xs font-bold text-primary uppercase">Demo Credentials</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                    {role === "PATIENT" && <>Email: <span className="font-bold">patient@carex.com</span></>}
                    {role === "DOCTOR" && <>Email: <span className="font-bold">doctor@carex.com</span></>}
                    {role === "LAB" && <>Email: <span className="font-bold">lab@carex.com</span></>}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                    Password: <span className="font-bold">123456</span>
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#111318] dark:text-slate-200">Email Address</label>
                    <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                            <span className="material-symbols-outlined text-[20px]">mail</span>
                        </div>
                        <input
                            {...register("email")}
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pl-11 text-base text-[#111318] placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-[#101723] dark:text-white"
                            placeholder="you@carexpatient.com"
                            type="email"
                        />
                    </div>
                    {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium text-[#111318] dark:text-slate-200">Password</label>
                    <div className="relative">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                            <span className="material-symbols-outlined text-[20px]">lock</span>
                        </div>
                        <input
                            {...register("password")}
                            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 pl-11 pr-11 text-base text-[#111318] placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary dark:border-slate-700 dark:bg-[#101723] dark:text-white"
                            placeholder="••••••••"
                            type="password"
                        />
                    </div>
                    {errors.password && <p className="text-xs text-red-500">{errors.password.message}</p>}
                </div>

                <div className="flex items-center justify-between mt-1">
                    <label className="flex items-center gap-2 cursor-pointer group">
                        <input className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary dark:border-slate-600 dark:bg-slate-800" type="checkbox" />
                        <span className="text-sm text-slate-600 group-hover:text-slate-800 dark:text-slate-400 dark:group-hover:text-slate-300 transition-colors">Remember me</span>
                    </label>
                    <Link href="#" className="text-sm font-medium text-primary hover:text-blue-600 transition-colors">Forgot Password?</Link>
                </div>

                <button
                    disabled={isLoading}
                    className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white shadow-lg shadow-blue-500/20 transition-transform active:scale-[0.98] hover:bg-blue-600 disabled:opacity-50"
                >
                    <span>{isLoading ? "Signing In..." : "Sign In"}</span>
                    {!isLoading && <span className="material-symbols-outlined text-[18px]">arrow_forward</span>}
                </button>

                <div className="relative py-2">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-slate-200 dark:border-slate-700"></div>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white px-2 text-slate-400 dark:bg-[#1a2230]">Or</span>
                    </div>
                </div>

                <button
                    type="button"
                    className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-6 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors dark:border-slate-700 dark:bg-[#252e3e] dark:text-slate-300 dark:hover:bg-[#2f3b4f] dark:hover:text-white"
                >
                    <span className="material-symbols-outlined text-[20px]">smartphone</span>
                    <span>Login with Phone</span>
                </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-700 text-center">
                <p className="text-sm text-slate-500 dark:text-slate-400">
                    Don&apos;t have an account?{" "}
                    <Link className="font-medium text-primary hover:text-blue-600 hover:underline" href="/auth/register">
                        Create Account
                    </Link>
                </p>
            </div>
        </div>
    );
}
