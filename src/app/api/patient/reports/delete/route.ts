import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { labTests } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function DELETE(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "PATIENT") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const testId = searchParams.get("id");

    if (!testId) {
      return NextResponse.json({ error: "Test ID required" }, { status: 400 });
    }

    const patientId = session.user.id;

    // First, check if the test exists and belongs to the patient
    const test = await db.query.labTests.findFirst({
      where: (labTests, { eq, and }) => 
        and(
          eq(labTests.id, testId),
          eq(labTests.patientId, patientId)
        ),
    });

    if (!test) {
      return NextResponse.json({ error: "Test not found" }, { status: 404 });
    }

    // Only allow deletion if status is PENDING
    if (test.status !== "PENDING") {
      return NextResponse.json({ 
        error: "Cannot delete test that is already being processed",
        message: "You can only cancel tests that haven't started yet" 
      }, { status: 403 });
    }

    // Delete the test
    await db
      .delete(labTests)
      .where(
        and(
          eq(labTests.id, testId),
          eq(labTests.patientId, patientId),
          eq(labTests.status, "PENDING")
        )
      );

    console.log(`[PATIENT REPORTS] Deleted pending test ${testId} for patient ${patientId}`);

    return NextResponse.json({ 
      success: true,
      message: "Test booking cancelled successfully" 
    });
  } catch (error) {
    console.error("[PATIENT REPORTS DELETE ERROR]", error);
    return NextResponse.json(
      { error: "Failed to delete test" },
      { status: 500 }
    );
  }
}
