import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, doctorProfiles } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
    try {
        const doctorsData = await db
            .select({
                user: users,
                profile: doctorProfiles,
            })
            .from(users)
            .leftJoin(doctorProfiles, eq(users.id, doctorProfiles.userId))
            .where(eq(users.role, "DOCTOR"));

        // Format for frontend
        const formattedDoctors = doctorsData.map(d => ({
            id: d.user.id,
            name: d.user.name,
            email: d.user.email,
            image: d.user.image || `https://images.unsplash.com/photo-1559839734-2b71f1536783?auto=format&fit=crop&q=80&w=400`,
            specialty: d.profile?.specialties ? JSON.parse(d.profile.specialties as string)[0] : "General Physician",
            hospital: d.profile?.hospital || "Private Clinic",
            location: d.profile?.location || "Dhaka",
            fee: d.profile?.consultationFee || 500,
            rating: "4.8",
            reviews: "24",
            experience: "10+ Years",
            patients: "1000+",
            about: d.profile?.bio || "Dedicated healthcare professional providing quality care.",
            degree: d.profile?.qualifications || "MBBS",
            available: "Today",
            slots: {
                today: ["10:00 AM", "11:00 AM", "04:00 PM"],
                tomorrow: ["09:00 AM", "10:30 AM", "05:00 PM"],
            },
            services: d.profile?.specialties ? JSON.parse(d.profile.specialties as string).map((s: string) => `${s} Consultation`) : ["General Consultation"]
        }));

        return NextResponse.json(formattedDoctors);
    } catch (error: any) {
        console.error("Fetch Doctors Error:", error);
        return NextResponse.json({
            error: "Internal Server Error",
            message: error.message,
            stack: process.env.NODE_ENV === "development" ? error.stack : undefined
        }, { status: 500 });
    }
}
