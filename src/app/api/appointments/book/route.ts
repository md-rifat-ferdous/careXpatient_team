import { NextResponse } from "next/server";
import { db } from "@/db";
import { appointments, transactions, doctorProfiles } from "@/db/schema";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { v4 as uuidv4 } from "uuid";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user || session.user.role !== "PATIENT") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { doctorId, appointmentDate, type, symptoms } = body;

        // 1. Get Doctor's Fees - Using explicit select to avoid LATERAL join issues
        const doctors = await db.select().from(doctorProfiles).where(eq(doctorProfiles.userId, doctorId)).limit(1);
        const doctor = doctors[0];

        if (!doctor) {
            return NextResponse.json({ error: "Doctor not found" }, { status: 404 });
        }

        const fee = type === "VIDEO" ? (doctor.videoFee || doctor.consultationFee) : doctor.consultationFee;

        // 2. Calculate Financials
        const platformCommission = Math.round(fee * 0.15); // 15%
        const gatewayFee = Math.round(fee * 0.025); // 2.5% for SSLCommerz (simulated)
        const netPayout = fee - platformCommission - gatewayFee;

        // 3. Create Appointment & Transaction in a Transaction
        const result = await db.transaction(async (tx) => {
            const appointmentId = uuidv4();
            await tx.insert(appointments).values({
                id: appointmentId,
                patientId: session.user.id,
                doctorId: doctorId,
                appointmentDate: new Date(appointmentDate),
                appointmentType: type,
                symptoms,
                status: "PENDING",
            });

            const transactionId = uuidv4();
            await tx.insert(transactions).values({
                id: transactionId,
                type: "APPOINTMENT",
                bookingId: appointmentId,
                patientId: session.user.id,
                providerId: doctorId,
                amount: fee,
                platformCommission,
                gatewayFee,
                netPayout,
                status: "PENDING",
                paymentMethod: "ONLINE",
            });

            return { appointmentId, transactionId };
        });

        return NextResponse.json({
            success: true,
            appointmentId: result.appointmentId,
            transactionId: result.transactionId,
            amount: fee
        });

    } catch (error) {
        console.error("Booking Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
