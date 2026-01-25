import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { appointments, prescriptions, users, patientProfiles } from "@/db/schema";
import { eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "DOCTOR") {
      return NextResponse.json(
        { error: "Unauthorized - Doctor access required" },
        { status: 401 }
      );
    }

    // Fetch all appointments where doctor is the current user
    const appointmentsData = await db
      .select()
      .from(appointments)
      .where(eq(appointments.doctorId, session.user.id));

    // Get unique patients with their details
    const patientMap = new Map();

    for (const apt of appointmentsData) {
      if (!patientMap.has(apt.patientId)) {
        // Fetch patient user data
        const patientUser = await db
          .select()
          .from(users)
          .where(eq(users.id, apt.patientId))
          .limit(1);

        // Fetch patient profile
        const patientProfile = await db
          .select()
          .from(patientProfiles)
          .where(eq(patientProfiles.userId, apt.patientId))
          .limit(1);

        const profile = patientProfile[0];
        const user = patientUser[0];

        patientMap.set(apt.patientId, {
          id: apt.patientId,
          name: user?.name || "Unknown",
          email: user?.email,
          age: profile?.age,
          gender: profile?.gender,
          bloodGroup: profile?.bloodGroup,
          address: profile?.address,
          recordCount: 0,
          appointments: [],
        });
      }

      const patient = patientMap.get(apt.patientId);
      patient.recordCount++;

      // Check if prescription exists for this appointment
      const prescriptionData = await db
        .select()
        .from(prescriptions)
        .where(eq(prescriptions.appointmentId, apt.id))
        .limit(1);

      patient.appointments.push({
        id: apt.id,
        appointmentDate: apt.appointmentDate,
        appointmentType: apt.appointmentType,
        status: apt.status,
        symptoms: apt.symptoms,
        hasPrescription: prescriptionData.length > 0,
        prescriptionId: prescriptionData[0]?.id,
      });
    }

    const patients = Array.from(patientMap.values()).sort(
      (a, b) => new Date(b.appointments[0]?.appointmentDate || 0).getTime() - 
                 new Date(a.appointments[0]?.appointmentDate || 0).getTime()
    );

    return NextResponse.json(patients, { status: 200 });
  } catch (error) {
    console.error("Error fetching doctor patients:", error);
    return NextResponse.json(
      { error: "Failed to fetch patients" },
      { status: 500 }
    );
  }
}
