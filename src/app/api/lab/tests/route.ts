import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { labTests } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "LAB") {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        // Fetch all tests for this lab
        const tests = await db.query.labTests.findMany({
            where: eq(labTests.labId, session.user.id),
            orderBy: (labTests, { desc }) => [desc(labTests.createdAt)],
        });

        return NextResponse.json({ tests }, { status: 200 });
    } catch (error) {
        console.error("Error fetching tests:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
