import "dotenv/config";
import { db, connection } from "./index";
import * as schema from "./schema";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

async function main() {
    const password = await bcrypt.hash("123456", 10);

    console.log("🌱 Starting Drizzle database seed...");

    // 1. Create ADMIN
    const adminId = uuidv4();
    await db.insert(schema.users).values({
        id: adminId,
        email: "admin@carex.com",
        name: "Platform Admin",
        password: password,
        role: "ADMIN",
    }).onDuplicateKeyUpdate({
        set: {
            name: "Platform Admin",
            password: password,
            role: "ADMIN"
        }
    });

    // 2. Create DOCTORS
    const doctorConfigs = [
        {
            email: "doctor@carex.com",
            name: "Dr. Sarah Khan",
            specialties: ["Cardiologist"],
            fee: 1500,
            video: 1200,
            hospital: "Square Hospital",
            location: "Panthapath, Dhaka",
            bio: "Experienced cardiologist specializing in interventional cardiology.",
        },
        {
            email: "malik@carex.com",
            name: "Dr. Ahmed Malik",
            specialties: ["Dermatologist"],
            fee: 1000,
            video: 800,
            hospital: "Popular Diagnostic",
            location: "Dhanmondi, Dhaka",
            bio: "Skincare specialist with focus on clinical dermatology.",
        },
        {
            email: "farhana@carex.com",
            name: "Dr. Farhana Akter",
            specialties: ["Dermatologist", "General Physician"],
            fee: 1200,
            video: 1000,
            hospital: "Skin Center",
            location: "Gulshan, Dhaka",
            bio: "Expert in aesthetic dermatology and general medicine.",
        }
    ];

    for (const config of doctorConfigs) {
        const dId = uuidv4();
        await db.insert(schema.users).values({
            id: dId,
            email: config.email,
            name: config.name,
            password: password,
            role: "DOCTOR",
        }).onDuplicateKeyUpdate({
            set: { name: config.name, password: password, role: "DOCTOR" }
        });

        // Get the real user ID if it already existed
        const user = await db.query.users.findFirst({
            where: (u, { eq }) => eq(u.email, config.email),
        });

        if (user) {
            await db.insert(schema.doctorProfiles).values({
                id: uuidv4(),
                userId: user.id,
                specialties: JSON.stringify(config.specialties),
                qualifications: "MBBS, MD, FCPS",
                consultationFee: config.fee,
                videoFee: config.video,
                hospital: config.hospital,
                location: config.location,
                bio: config.bio,
                isVerified: true,
            }).onDuplicateKeyUpdate({
                set: {
                    specialties: JSON.stringify(config.specialties),
                    consultationFee: config.fee,
                    videoFee: config.video,
                    hospital: config.hospital,
                    location: config.location,
                    isVerified: true,
                }
            });
        }
    }

    // 3. Create LAB
    const labId = uuidv4();
    await db.insert(schema.users).values({
        id: labId,
        email: "lab@carex.com",
        name: "Popular Diagnostic",
        password: password,
        role: "LAB",
    }).onDuplicateKeyUpdate({
        set: { name: "Popular Diagnostic", password: password, role: "LAB" }
    });

    const labUser = await db.query.users.findFirst({ where: (u, { eq }) => eq(u.email, "lab@carex.com") });
    if (labUser) {
        await db.insert(schema.labProfiles).values({
            id: uuidv4(),
            userId: labUser.id,
            labName: "Popular Diagnostic Center",
            location: "Dhanmondi, Dhaka",
            testTypes: JSON.stringify(["Blood Test", "X-Ray", "MRI"]),
            isVerified: true,
        }).onDuplicateKeyUpdate({ set: { labName: "Popular Diagnostic Center", isVerified: true } });
    }

    // 4. Create PATIENTS
    const patientConfigs = [
        { email: "patient@carex.com", name: "Mr. Rahim Ali", age: 35, blood: "O+" },
        { email: "karim@carex.com", name: "Abdul Karim", age: 45, blood: "A+" },
        { email: "begum@carex.com", name: "Fatima Begum", age: 28, blood: "B+" }
    ];

    for (const config of patientConfigs) {
        const pId = uuidv4();
        await db.insert(schema.users).values({
            id: pId,
            email: config.email,
            name: config.name,
            password: password,
            role: "PATIENT",
        }).onDuplicateKeyUpdate({
            set: { name: config.name, password: password, role: "PATIENT" }
        });

        const pUser = await db.query.users.findFirst({ where: (u, { eq }) => eq(u.email, config.email) });
        if (pUser) {
            await db.insert(schema.patientProfiles).values({
                id: uuidv4(),
                userId: pUser.id,
                gender: "MALE",
                age: config.age,
                bloodGroup: config.blood,
            }).onDuplicateKeyUpdate({ set: { age: config.age, bloodGroup: config.blood } });
        }
    }

    console.log("✅ Drizzle database seeded successfully!");
    console.log("ℹ️  Only real patient bookings will appear in lab queue");
}

main()
    .catch((e) => {
        console.error("❌ Drizzle seed error:", e);
        process.exit(1);
    })
    .finally(async () => {
        await connection.end();
    });
