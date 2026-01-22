import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { appointments, notifications } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function PATCH(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "DOCTOR") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const appointmentId = params.id;
        const doctorId = session.user.id;
        const body = await request.json();
        const { status, reason } = body;

        if (!status) {
            return NextResponse.json({ error: "Status is required" }, { status: 400 });
        }

        // Update the appointment status
        await db
            .update(appointments)
            .set({ status, reason: reason || null })
            .where(and(eq(appointments.id, appointmentId), eq(appointments.doctorId, doctorId)));

        // If Rejected, create a notification for the patient
        if (status === "REJECTED") {
            // Fetch appointment to get patientId
            const appointment = await db.query.appointments.findFirst({
                where: eq(appointments.id, appointmentId),
                with: {
                    doctor: true
                }
            });

            if (appointment) {
                const { v4: uuidv4 } = require("uuid");
                await db.insert(notifications).values({
                    id: uuidv4(),
                    userId: appointment.patientId,
                    title: "Appointment Rejected",
                    message: `Dr. ${appointment.doctor.name} has rejected your appointment.${reason ? ` Reason: ${reason}` : ""}`,
                    type: "APPOINTMENT_UPDATE",
                    isRead: false
                });
            }
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Update Appointment Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
