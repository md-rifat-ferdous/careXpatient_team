import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { transactions, doctorProfiles } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "DOCTOR") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const doctorId = session.user.id;

        // Get all transactions for this doctor
        const allTransactions = await db.select().from(transactions).where(
            eq(transactions.providerId, doctorId)
        );

        // Get doctor profile
        const doctorProfile = await db.query.doctorProfiles.findFirst({
            where: eq(doctorProfiles.userId, doctorId)
        });

        // Get PAID transactions
        const paidTransactions = allTransactions.filter(t => t.status === "PAID");

        return NextResponse.json({
            debug: {
                doctorId,
                totalTransactions: allTransactions.length,
                allTransactionStatuses: allTransactions.map(t => ({
                    id: t.id,
                    status: t.status,
                    netPayout: t.netPayout,
                    createdAt: t.createdAt,
                    providerId: t.providerId
                })),
                paidTransactionsCount: paidTransactions.length,
                paidTransactions: paidTransactions.map(t => ({
                    id: t.id,
                    netPayout: t.netPayout,
                    createdAt: t.createdAt
                })),
                doctorProfile: {
                    pendingBalance: doctorProfile?.pendingBalance,
                    totalEarnings: doctorProfile?.totalEarnings
                }
            }
        });
    } catch (error) {
        console.error("Debug Error:", error);
        return NextResponse.json({ error: String(error) }, { status: 500 });
    }
}
