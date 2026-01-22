import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { labTests, users, patientProfiles } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "PATIENT") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const patientId = session.user.id;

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

    console.log(`[PATIENT REPORTS] Found ${tests.length} tests for patient ${patientId}`);

    return NextResponse.json({ tests });
  } catch (error) {
    console.error("[PATIENT REPORTS ERROR]", error);
    return NextResponse.json(
      { error: "Failed to fetch reports" },
      { status: 500 }
    );
  }
}
