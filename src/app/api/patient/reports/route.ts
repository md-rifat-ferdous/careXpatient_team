import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { labTests, appointments, prescriptions, users, doctorProfiles } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const patientId = searchParams.get("patientId") || session.user.id;

    // Only allow patients to view their own reports, doctors can view their patients
    if (session.user.role === "PATIENT" && patientId !== session.user.id) {
      return NextResponse.json(
        { error: "Forbidden - Can only view own reports" },
        { status: 403 }
      );
    }

    // Fetch all lab tests for this patient with their status
    const tests = await db
      .select({
        id: labTests.id,
        testName: labTests.testName,
        testDate: labTests.testDate,
        status: labTests.status,
        result: labTests.result,
        reportUrl: labTests.reportUrl,
        remarks: labTests.remarks,
        price: labTests.price,
        createdAt: labTests.createdAt,
      })
      .from(labTests)
      .where(eq(labTests.patientId, patientId))
      .orderBy(labTests.createdAt);

    // Fetch completed appointments with prescriptions (consultations)
    const consultationAppointments = await db
      .select()
      .from(appointments)
      .where(
        and(
          eq(appointments.patientId, patientId),
          eq(appointments.status, "COMPLETED")
        )
      )
      .orderBy(appointments.appointmentDate);

    // Format consultations to include prescription details
    const formattedConsultations = [];

    for (const apt of consultationAppointments) {
      // Fetch doctor details
      const doctorUser = await db
        .select()
        .from(users)
        .where(eq(users.id, apt.doctorId))
        .limit(1);

      const doctorProfile = await db
        .select()
        .from(doctorProfiles)
        .where(eq(doctorProfiles.userId, apt.doctorId))
        .limit(1);

      // Fetch prescription if exists
      const prescriptionData = await db
        .select()
        .from(prescriptions)
        .where(eq(prescriptions.appointmentId, apt.id))
        .limit(1);

      formattedConsultations.push({
        id: apt.id,
        type: "consultation",
        doctorName: doctorUser[0]?.name || "Unknown",
        doctorSpecialty: doctorProfile[0]?.specialties,
        appointmentDate: apt.appointmentDate,
        appointmentType: apt.appointmentType,
        symptoms: apt.symptoms,
        prescription: prescriptionData[0]
          ? {
              id: prescriptionData[0].id,
              medicines: JSON.parse(prescriptionData[0].medicines),
              instructions: prescriptionData[0].instructions,
              createdAt: prescriptionData[0].createdAt,
            }
          : null,
      });
    }

    console.log(`[PATIENT REPORTS] Found ${tests.length} lab tests and ${formattedConsultations.length} consultations for patient ${patientId}`);

    return NextResponse.json({ 
      tests,
      consultations: formattedConsultations,
    });
  } catch (error) {
    console.error("[PATIENT REPORTS ERROR]", error);
    return NextResponse.json(
      { error: "Failed to fetch reports" },
      { status: 500 }
    );
  }
}
