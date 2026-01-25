import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { appointments, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

export async function GET() {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "PATIENT") {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const patientId = session.user.id;

        const data = await db
            .select({
                id: appointments.id,
                doctorId: appointments.doctorId,
                doctorName: users.name,
                appointmentDate: appointments.appointmentDate,
                appointmentType: appointments.appointmentType,
                symptoms: appointments.symptoms,
                status: appointments.status,
                reason: appointments.reason,
                createdAt: appointments.createdAt,
            })
            .from(appointments)
            .leftJoin(users, eq(appointments.doctorId, users.id))
            .where(eq(appointments.patientId, patientId))
            .orderBy(desc(appointments.appointmentDate));

        return NextResponse.json(data);
    } catch (error) {
        console.error("Fetch Patient Appointments Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
