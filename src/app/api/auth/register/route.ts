import { NextResponse } from "next/server";
import { db } from "@/db";
import { users, patientProfiles, doctorProfiles, labProfiles } from "@/db/schema";
import { eq, or } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { v4 as uuidv4 } from "uuid";

const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
    role: z.enum(["PATIENT", "DOCTOR", "LAB"]),
    phone: z.string().optional(),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, password, role, phone } = registerSchema.parse(body);

        const existingUser = await db.query.users.findFirst({
            where: or(
                eq(users.email, email),
                phone ? eq(users.phone, phone) : undefined
            ),
        });

        if (existingUser) {
            return NextResponse.json(
                { message: "User with this email or phone already exists" },
                { status: 400 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const userId = uuidv4();

        await db.insert(users).values({
            id: userId,
            name,
            email,
            password: hashedPassword,
            role,
            phone: phone || null,
        });

        // Create role-specific profile
        if (role === "PATIENT") {
            await db.insert(patientProfiles).values({
                id: uuidv4(),
                userId: userId,
            });
        } else if (role === "DOCTOR") {
            await db.insert(doctorProfiles).values({
                id: uuidv4(),
                userId: userId,
                specialties: "[]",
                qualifications: "",
                location: "",
                consultationFee: 500, // Default consultation fee in BDT
                videoFee: 750, // Default video consultation fee
            });
        } else if (role === "LAB") {
            await db.insert(labProfiles).values({
                id: uuidv4(),
                userId: userId,
                labName: name,
                testTypes: "[]",
                location: "",
            });
        }

        return NextResponse.json(
            { message: "User registered successfully", userId },
            { status: 201 }
        );
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json({ message: error.issues[0].message }, { status: 400 });
        }
        console.error("Registration error:", error);
        return NextResponse.json({ message: "Internal server error" }, { status: 500 });
    }
}
