import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { labTests } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "LAB") {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { testId, status } = await req.json();

        if (!testId || !status) {
            return NextResponse.json({ message: "Missing testId or status" }, { status: 400 });
        }

        // Valid statuses
        const validStatuses = ["PENDING", "COLLECTED", "IN_LAB", "PROCESSING", "COMPLETED"];
        if (!validStatuses.includes(status)) {
            return NextResponse.json({ message: "Invalid status" }, { status: 400 });
        }

        // Update the test status
        await db.update(labTests)
            .set({ status })
            .where(eq(labTests.id, testId));

        console.log(`[STATUS UPDATE] Test ${testId} updated to ${status} by lab ${session.user.id}`);

        return NextResponse.json({
            message: "Status updated successfully",
            testId,
            newStatus: status,
        }, { status: 200 });

    } catch (error) {
        console.error("Error updating test status:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
