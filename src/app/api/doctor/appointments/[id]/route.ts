import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { appointments, notifications, users } from "@/db/schema";
import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "DOCTOR") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        // Properly unwrap params promise
        const { id: appointmentId } = await params;
        const doctorId = session.user.id;
        const body = await request.json();
        const { status, reason } = body;

        if (!status) {
            return NextResponse.json({ error: "Status is required" }, { status: 400 });
        }

        // Verify the appointment belongs to this doctor
        const appointmentList = await db
            .select()
            .from(appointments)
            .where(eq(appointments.id, appointmentId))
            .limit(1);

        if (!appointmentList || appointmentList.length === 0 || appointmentList[0].doctorId !== doctorId) {
            return NextResponse.json({ error: "Appointment not found or unauthorized" }, { status: 404 });
        }

        const appointment = appointmentList[0];

        // Update the appointment status
        await db
            .update(appointments)
            .set({ status, reason: reason || null })
            .where(eq(appointments.id, appointmentId));

        // Get doctor name for notification
        const doctorList = await db
            .select({ name: users.name })
            .from(users)
            .where(eq(users.id, doctorId))
            .limit(1);

        const doctorName = doctorList?.[0]?.name || "Doctor";

        // Create notifications based on status
        if (status === "REJECTED") {
            await db.insert(notifications).values({
                id: uuidv4(),
                userId: appointment.patientId,
                title: "Appointment Rejected",
                message: `Dr. ${doctorName} has rejected your appointment.${reason ? ` Reason: ${reason}` : ""}`,
                type: "APPOINTMENT_UPDATE",
                isRead: false,
                createdAt: new Date(),
            });
        } else if (status === "ACCEPTED") {
            await db.insert(notifications).values({
                id: uuidv4(),
                userId: appointment.patientId,
                title: "Appointment Accepted",
                message: `Dr. ${doctorName} has accepted your appointment request!`,
                type: "APPOINTMENT_UPDATE",
                isRead: false,
                createdAt: new Date(),
            });
        } else if (status === "COMPLETED") {
            await db.insert(notifications).values({
                id: uuidv4(),
                userId: appointment.patientId,
                title: "Appointment Completed",
                message: `Your appointment with Dr. ${doctorName} has been marked as completed.`,
                type: "APPOINTMENT_UPDATE",
                isRead: false,
                createdAt: new Date(),
            });
        }

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error("Update Appointment Error:", error);
        return NextResponse.json({ error: "Failed to update appointment. Please try again." }, { status: 500 });
    }
}
