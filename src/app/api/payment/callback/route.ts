import { NextResponse } from "next/server";
import { db } from "@/db";
import { transactions, appointments, users, doctorProfiles, labProfiles } from "@/db/schema";
import { eq, sql } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function POST(request: Request) {
    try {
        const formData = await request.formData();
        const status = formData.get("status");
        const tran_id = formData.get("tran_id") as string;
        const val_id = formData.get("val_id") as string;

        if (status === "VALID") {
            // 1. Update Transaction & Status in a Transaction
            await db.transaction(async (tx) => {
                const transaction = await tx.query.transactions.findFirst({
                    where: eq(transactions.id, tran_id),
                });

                if (!transaction) throw new Error("Transaction not found");

                await tx.update(transactions)
                    .set({
                        status: "PAID",
                        transactionId: val_id,
                    })
                    .where(eq(transactions.id, tran_id));

                // 2. Update Appointment Status
                if (transaction.type === "APPOINTMENT" && transaction.bookingId) {
                    await tx.update(appointments)
                        .set({ status: "CONFIRMED" })
                        .where(eq(appointments.id, transaction.bookingId));
                }

                // 3. Increment Provider's Pending Balance & Total Earnings
                if (transaction.providerId) {
                    const provider = await tx.query.users.findFirst({
                        where: eq(users.id, transaction.providerId),
                        with: { doctorProfile: true, labProfile: true }
                    });

                    if (provider?.role === "DOCTOR" && provider.doctorProfile) {
                        await tx.update(doctorProfiles)
                            .set({ 
                                pendingBalance: sql`${doctorProfiles.pendingBalance} + ${transaction.netPayout}`,
                                totalEarnings: sql`${doctorProfiles.totalEarnings} + ${transaction.netPayout}`
                            })
                            .where(eq(doctorProfiles.userId, transaction.providerId));
                    } else if (provider?.role === "LAB" && provider.labProfile) {
                        await tx.update(labProfiles)
                            .set({ 
                                pendingBalance: sql`${labProfiles.pendingBalance} + ${transaction.netPayout}`,
                                totalEarnings: sql`${labProfiles.totalEarnings} + ${transaction.netPayout}`
                            })
                            .where(eq(labProfiles.userId, transaction.providerId));
                    }
                }
            });

            return redirect("/payment/success");
        } else {
            return redirect("/payment/fail");
        }
    } catch (error) {
        console.error("Payment Callback Error:", error);
        return redirect("/payment/fail");
    }
}

// Redirect for GET requests from browser
export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    if (status === "success") return redirect("/payment/success");
    return redirect("/payment/fail");
}
