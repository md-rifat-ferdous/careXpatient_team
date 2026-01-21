import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { appointments, transactions, users } from "@/db/schema";
import { eq, sql, and } from "drizzle-orm";

export async function GET() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "DOCTOR") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const doctorId = session.user.id;

        // 1. Get Today's Appointments
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);

        const todayAppointments = await db.select().from(appointments).where(
            and(
                eq(appointments.doctorId, doctorId),
                sql`${appointments.appointmentDate} >= ${today} AND ${appointments.appointmentDate} < ${tomorrow}`
            )
        );

        // 2. Total Appointments (all time)
        const totalApps = await db.select({ count: sql<number>`count(*)` }).from(appointments).where(eq(appointments.doctorId, doctorId));

        // 3. Pending Appointments
        const pendingApps = await db.select({ count: sql<number>`count(*)` }).from(appointments).where(
            and(
                eq(appointments.doctorId, doctorId),
                eq(appointments.status, "PENDING")
            )
        );

        // 4. Today's Earnings
        const todayEarnings = await db.select({ total: sql<number>`sum(${transactions.netPayout})` }).from(transactions).where(
            and(
                eq(transactions.providerId, doctorId),
                eq(transactions.status, "SUCCESS") // Only successful payments
            )
        );

        // 5. Recent Appointments for Schedule
        const scheduleData = await db
            .select({
                appointment: appointments,
                patient: users,
            })
            .from(appointments)
            .leftJoin(users, eq(appointments.patientId, users.id))
            .where(eq(appointments.doctorId, doctorId))
            .orderBy(sql`${appointments.appointmentDate} DESC`)
            .limit(5);

        return NextResponse.json({
            todayCount: todayAppointments.length,
            totalCount: totalApps[0]?.count || 0,
            pendingCount: pendingApps[0]?.count || 0,
            todayEarnings: todayEarnings[0]?.total || 0,
            schedule: scheduleData.map(s => ({
                id: s.appointment.id,
                time: s.appointment.appointmentDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                patient: s.patient?.name || "Unknown Patient",
                type: s.appointment.appointmentType,
                status: s.appointment.status
            }))
        });
    } catch (error) {
        console.error("Doctor Stats Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
