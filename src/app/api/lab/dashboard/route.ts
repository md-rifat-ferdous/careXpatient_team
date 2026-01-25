import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { labTests, users, transactions, labProfiles } from "@/db/schema";
import { eq, and, gte, lt } from "drizzle-orm";

export async function GET() {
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
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);
        
        const todayTests = allTests.filter(t => {
            const testDate = new Date(t.testDate);
            return testDate >= today && testDate < tomorrow;
        }).length;

        // Today's Earnings (transactions created today, all statuses except REFUNDED/CANCELLED)
        const todayEarningsResult = await db.select().from(transactions).where(
            and(
                eq(transactions.providerId, session.user.id),
                gte(transactions.createdAt, today),
                lt(transactions.createdAt, tomorrow)
            )
        );
        const todayEarningsValue = todayEarningsResult
            .filter(t => t.status !== "REFUNDED" && t.status !== "CANCELLED")
            .reduce((sum, t) => sum + (t.netPayout || 0), 0);
        const todayEarnings = [{ total: todayEarningsValue }];

        // Get Lab Profile for Pending & Total Earnings
        const labProfile = await db.query.labProfiles.findFirst({
            where: eq(labProfiles.userId, session.user.id),
        });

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
            todayEarnings: Number(todayEarnings[0]?.total) || 0,
            pendingBalance: Number(labProfile?.pendingBalance) || 0,
            totalEarnings: Number(labProfile?.totalEarnings) || 0,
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
