import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { transactions, doctorProfiles, users } from "@/db/schema";
import { eq, gte, lt, and } from "drizzle-orm";

export async function GET() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "DOCTOR") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const doctorId = session.user.id;

        // 1. Get Today's Earnings
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const tomorrow = new Date(today);
        tomorrow.setDate(today.getDate() + 1);

        // Get today's earnings from all transaction statuses (PENDING, PAID, REFUNDED)
        // Only exclude REFUNDED and CANCELLED transactions
        const todayEarningsResult = await db.select().from(transactions).where(
            and(
                eq(transactions.providerId, doctorId),
                gte(transactions.createdAt, today),
                lt(transactions.createdAt, tomorrow)
            )
        );

        const todayEarnings = todayEarningsResult
            .filter(t => t.status !== "REFUNDED" && t.status !== "CANCELLED")
            .reduce((sum, t) => sum + (t.netPayout || 0), 0);

        // 2. Get Doctor Profile for Pending & Total Earnings
        const doctorProfile = await db.query.doctorProfiles.findFirst({
            where: eq(doctorProfiles.userId, doctorId),
        });

        // 3. Get All Transactions for this Doctor using db.select() for better reliability
        const allTransactionsResult = await db.select().from(transactions).where(
            eq(transactions.providerId, doctorId)
        );

        console.log("Doctor Earnings - Raw transactions:", {
            count: allTransactionsResult.length,
            sample: allTransactionsResult.slice(0, 2),
        });

        // Sort by createdAt descending and limit to 500
        const allTransactions = allTransactionsResult
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
            .slice(0, 500);

        // Enrich transactions with patient data
        const enrichedTransactions = await Promise.all(
            allTransactions.map(async (transaction) => {
                const patient = await db.query.users.findFirst({
                    where: eq(users.id, transaction.patientId),
                });
                // Ensure all numeric fields are proper numbers
                const amount = Number(transaction.amount) || 0;
                const platformCommission = Number(transaction.platformCommission) || 0;
                const gatewayFee = Number(transaction.gatewayFee) || 0;
                const netPayout = Number(transaction.netPayout) || 0;
                
                return {
                    id: transaction.id,
                    amount,
                    platformCommission,
                    gatewayFee,
                    netPayout,
                    status: transaction.status || "PENDING",
                    type: transaction.type || "APPOINTMENT",
                    createdAt: transaction.createdAt,
                    patientName: patient?.name || "Unknown Patient",
                };
            })
        );

        const todayEarningsNum = Number(todayEarnings) || 0;
        const pendingBalanceNum = Number(doctorProfile?.pendingBalance) || 0;
        const totalEarningsNum = Number(doctorProfile?.totalEarnings) || 0;

        return NextResponse.json({
            todayEarnings: todayEarningsNum,
            pendingBalance: pendingBalanceNum,
            totalEarnings: totalEarningsNum,
            transactions: enrichedTransactions,
        });
    } catch (error) {
        console.error("Doctor Earnings Error:", error);
        return NextResponse.json({ error: "Internal Server Error", details: String(error) }, { status: 500 });
    }
}
