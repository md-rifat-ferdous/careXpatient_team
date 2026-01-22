import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { appointments, prescriptions, labTests, transactions, users } from "@/db/schema";
import { eq, sql, and, desc } from "drizzle-orm";

export async function GET() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "PATIENT") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const patientId = session.user.id;

        // 1. Upcoming Appointments
        const now = new Date();
        const upcomingApps = await db.select({ count: sql<number>`count(*)` }).from(appointments).where(
            and(
                eq(appointments.patientId, patientId),
                sql`${appointments.appointmentDate} >= ${now}`
            )
        );

        // 2. Total Prescriptions
        const totalPrescriptions = await db.select({ count: sql<number>`count(*)` }).from(prescriptions).where(eq(prescriptions.patientId, patientId));

        // 3. Lab Reports (count or pending)
        const totalLabs = await db.select({ count: sql<number>`count(*)` }).from(labTests).where(eq(labTests.patientId, patientId));

        // 4. Total Spent
        const totalSpent = await db.select({ total: sql<number>`sum(${transactions.amount})` }).from(transactions).where(
            and(
                eq(transactions.patientId, patientId),
                eq(transactions.status, "SUCCESS")
            )
        );

        // 5. Recent Activity
        const recentActivityData = await db
            .select({
                appointment: appointments,
                doctor: users,
            })
            .from(appointments)
            .leftJoin(users, eq(appointments.doctorId, users.id))
            .where(eq(appointments.patientId, patientId))
            .orderBy(desc(appointments.createdAt))
            .limit(5);

        return NextResponse.json({
            upcomingCount: upcomingApps[0]?.count || 0,
            prescriptionCount: totalPrescriptions[0]?.count || 0,
            labCount: totalLabs[0]?.count || 0,
            totalSpent: totalSpent[0]?.total || 0,
            activities: recentActivityData.map(a => ({
                id: a.appointment.id,
                title: `Booking with ${a.doctor?.name || "Doctor"}`,
                date: a.appointment.createdAt?.toLocaleDateString(),
                type: a.appointment.status
            }))
        });
    } catch (error) {
        console.error("Patient Stats Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
