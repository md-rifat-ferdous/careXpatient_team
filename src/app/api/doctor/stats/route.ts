import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { appointments, transactions, users, doctorProfiles } from "@/db/schema";
import { eq, sql, and, gte, lt } from "drizzle-orm";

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
                gte(appointments.appointmentDate, today),
                lt(appointments.appointmentDate, tomorrow)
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

        // 4. Today's Earnings (only PAID transactions)
        // Get all PAID transactions for this doctor and calculate today's earnings
        const paidTransactionsResult = await db.select().from(transactions).where(
            and(
                eq(transactions.providerId, doctorId),
                eq(transactions.status, "PAID")
            )
        );
        
        // Filter for today's transactions (comparing dates in JS to handle timezone properly)
        const todayEarningsValue = paidTransactionsResult
            .filter(t => {
                if (!t.createdAt) return false;
                const txDate = new Date(t.createdAt);
                txDate.setHours(0, 0, 0, 0);
                return txDate.getTime() === today.getTime();
            })
            .reduce((sum, t) => sum + (t.netPayout || 0), 0);
        
        const todayEarnings = [{ total: todayEarningsValue }];

        // 5. Get Doctor Profile for Pending & Total Earnings
        const doctorProfile = await db.query.doctorProfiles.findFirst({
            where: eq(doctorProfiles.userId, doctorId),
        });

        // 6. Recent Appointments for Schedule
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
            todayEarnings: Number(todayEarnings[0]?.total) || 0,
            pendingBalance: Number(doctorProfile?.pendingBalance) || 0,
            totalEarnings: Number(doctorProfile?.totalEarnings) || 0,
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
