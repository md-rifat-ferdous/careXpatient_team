import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { labTests, users } from "@/db/schema";
import { eq, sql, and, gte } from "drizzle-orm";

export async function GET(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "LAB") {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        // Get all tests for this lab with patient names
        console.log("[DASHBOARD] Fetching tests for lab ID:", session.user.id);
        const allTests = await db
            .select({
                id: labTests.id,
                testName: labTests.testName,
                patientId: labTests.patientId,
                patientName: users.name,
                status: labTests.status,
                testDate: labTests.testDate,
                price: labTests.price,
                createdAt: labTests.createdAt,
            })
            .from(labTests)
            .innerJoin(users, eq(labTests.patientId, users.id));
        
        console.log("[DASHBOARD] Found", allTests.length, "tests for this lab");

        // Calculate stats
        const totalTests = allTests.length;
        const pendingTests = allTests.filter(t => t.status === "PENDING").length;
        const processingTests = allTests.filter(t => t.status === "PROCESSING").length;
        const completedTests = allTests.filter(t => t.status === "COMPLETED").length;

        // Today's tests
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayTests = allTests.filter(t => {
            const testDate = new Date(t.testDate);
            return testDate >= today;
        }).length;

        // Recent tests (last 5)
        const recentTests = allTests
            .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime())
            .slice(0, 5)
            .map(t => ({
                id: t.id,
                testName: t.testName,
                patientId: t.patientId,
                patientName: t.patientName,
                status: t.status,
                testDate: t.testDate,
                price: t.price,
                createdAt: t.createdAt,
            }));

        return NextResponse.json({
            totalTests,
            pendingTests,
            processingTests,
            completedTests,
            todayTests,
            recentTests,
        }, { status: 200 });
    } catch (error) {
        console.error("Error fetching dashboard data:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
