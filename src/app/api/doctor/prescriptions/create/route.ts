import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { prescriptions, appointments, users } from "@/db/schema";
import { eq, and } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "DOCTOR") {
      return NextResponse.json(
        { error: "Unauthorized - Doctor access required" },
        { status: 401 }
      );
    }

    const { patientId, appointmentId, medicines, instructions } = await req.json();

    // Validate required fields
    if (!patientId || !appointmentId || !medicines || medicines.length === 0) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Verify doctor owns this appointment
    const appointment = await db
      .select()
      .from(appointments)
      .where(eq(appointments.id, appointmentId))
      .limit(1);

    if (appointment.length === 0) {
      return NextResponse.json(
        { error: "Appointment not found" },
        { status: 404 }
      );
    }

    const apt = appointment[0];

    if (apt.doctorId !== session.user.id) {
      return NextResponse.json(
        { error: "Unauthorized - You can only write prescriptions for your appointments" },
        { status: 403 }
      );
    }

    if (apt.patientId !== patientId) {
      return NextResponse.json(
        { error: "Patient ID does not match appointment" },
        { status: 400 }
      );
    }

    // Check if prescription already exists for this appointment
    const existingPrescription = await db
      .select()
      .from(prescriptions)
      .where(eq(prescriptions.appointmentId, appointmentId))
      .limit(1);

    if (existingPrescription.length > 0) {
      return NextResponse.json(
        { error: "A prescription already exists for this appointment" },
        { status: 409 }
      );
    }

    // Create prescription with medicines stringified as JSON
    const result = await db
      .insert(prescriptions)
      .values({
        id: `presc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        appointmentId,
        patientId,
        doctorId: session.user.id,
        medicines: JSON.stringify(medicines),
        instructions: instructions || "",
      });

    const createdPrescription = await db
      .select()
      .from(prescriptions)
      .where(eq(prescriptions.appointmentId, appointmentId))
      .limit(1);

    return NextResponse.json(
      {
        message: "Prescription created successfully",
        prescription: {
          id: createdPrescription[0].id,
          appointmentId: createdPrescription[0].appointmentId,
          patientId: createdPrescription[0].patientId,
          medicines: JSON.parse(createdPrescription[0].medicines),
          instructions: createdPrescription[0].instructions,
          createdAt: createdPrescription[0].createdAt,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating prescription:", error);
    return NextResponse.json(
      { error: "Failed to create prescription" },
      { status: 500 }
    );
  }
}
