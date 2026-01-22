import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { labTests } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || session.user.role !== "LAB") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { testId, reportUrl, remarks } = await req.json();

    if (!testId || !reportUrl) {
      return NextResponse.json(
        { error: "Test ID and report URL are required" },
        { status: 400 }
      );
    }

    // Update the test with report URL and set status to COMPLETED
    await db
      .update(labTests)
      .set({
        reportUrl,
        remarks: remarks || null,
        status: "COMPLETED",
      })
      .where(eq(labTests.id, testId));

    console.log(`[REPORT UPLOAD] Test ${testId} completed with report: ${reportUrl}`);

    return NextResponse.json({
      success: true,
      message: "Report uploaded successfully",
    });
  } catch (error) {
    console.error("[REPORT UPLOAD ERROR]", error);
    return NextResponse.json(
      { error: "Failed to upload report" },
      { status: 500 }
    );
  }
}
