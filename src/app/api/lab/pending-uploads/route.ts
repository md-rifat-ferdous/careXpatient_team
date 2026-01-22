import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { labTests, users, patientProfiles } from "@/db/schema";
import { eq, and, or, isNull } from "drizzle-orm";

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "LAB") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Fetch PROCESSING and COMPLETED tests that need report upload (reportUrl is null)
    const tests = await db
      .select({
        testId: labTests.id,
        testType: labTests.testName,
        status: labTests.status,
        createdAt: labTests.createdAt,
        patientId: labTests.patientId,
        patientName: users.name,
        patientEmail: users.email,
      })
      .from(labTests)
      .innerJoin(users, eq(labTests.patientId, users.id))
      .where(
        and(
          or(
            eq(labTests.status, "PROCESSING"),
            eq(labTests.status, "COMPLETED")
          ),
          isNull(labTests.reportUrl) // Only tests without uploaded report
        )
      );

    console.log(`[LAB PENDING UPLOADS] Found ${tests.length} tests ready for report upload`);

    return NextResponse.json({ tests });
  } catch (error) {
    console.error("[LAB PENDING UPLOADS ERROR]", error);
    return NextResponse.json(
      { error: "Failed to fetch pending uploads" },
      { status: 500 }
    );
  }
}
