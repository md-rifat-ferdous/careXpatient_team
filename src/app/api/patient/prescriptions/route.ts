import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { prescriptions, appointments, users, doctorProfiles } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const patientId = searchParams.get("patientId") || session.user.id;

    // Only allow patients to view their own prescriptions, doctors can view their patients'
    if (session.user.role === "PATIENT" && patientId !== session.user.id) {
      return NextResponse.json(
        { error: "Forbidden - Can only view own prescriptions" },
        { status: 403 }
      );
    }

    // Fetch all prescriptions for the patient
    const patientPrescriptions = await db
      .select()
      .from(prescriptions)
      .where(eq(prescriptions.patientId, patientId))
      .orderBy(prescriptions.createdAt);

    // Enrich with doctor and appointment details
    const enrichedPrescriptions = [];

    for (const presc of patientPrescriptions) {
      // Fetch doctor details
      const doctorUser = await db
        .select()
        .from(users)
        .where(eq(users.id, presc.doctorId))
        .limit(1);

      const doctorProfile = await db
        .select()
        .from(doctorProfiles)
        .where(eq(doctorProfiles.userId, presc.doctorId))
        .limit(1);

      // Fetch appointment details
      const appointmentData = await db
        .select()
        .from(appointments)
        .where(eq(appointments.id, presc.appointmentId))
        .limit(1);

      enrichedPrescriptions.push({
        id: presc.id,
        appointmentId: presc.appointmentId,
        doctor: doctorUser[0]?.name || "Unknown Doctor",
        specialty: doctorProfile[0]?.specialties,
        medicines: JSON.parse(presc.medicines),
        instructions: presc.instructions,
        date: presc.createdAt,
        status: "Active",
        verified: doctorProfile[0]?.isVerified || false,
        symptoms: appointmentData[0]?.symptoms,
      });
    }

    console.log(
      `[PATIENT PRESCRIPTIONS] Found ${enrichedPrescriptions.length} prescriptions for patient ${patientId}`
    );

    return NextResponse.json({ prescriptions: enrichedPrescriptions });
  } catch (error) {
    console.error("[PATIENT PRESCRIPTIONS ERROR]", error);
    return NextResponse.json(
      { error: "Failed to fetch prescriptions" },
      { status: 500 }
    );
  }
}
