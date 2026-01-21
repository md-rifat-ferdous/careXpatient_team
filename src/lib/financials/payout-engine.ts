import { db } from "@/db";
import { users, transactions, doctorProfiles, labProfiles, notifications } from "@/db/schema";
import { eq, gt, sql } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";

/**
 * Payout Logic (Simulated for Prototype)
 */
export async function processBatchPayouts() {
    try {
        const doctors = await db.query.doctorProfiles.findMany({
            where: (profile, { gt }) => gt(profile.pendingBalance, 0),
        });

        const labs = await db.query.labProfiles.findMany({
            where: (profile, { gt }) => gt(profile.pendingBalance, 0),
        });

        const providers = [
            ...doctors.map(d => ({ id: d.userId, type: 'DOCTOR', amount: d.pendingBalance, profileId: d.id })),
            ...labs.map(l => ({ id: l.userId, type: 'LAB', amount: l.pendingBalance, profileId: l.id })),
        ];

        for (const provider of providers) {
            await db.transaction(async (tx) => {
                // 1. Create Withdrawal Transaction
                await tx.insert(transactions).values({
                    id: uuidv4(),
                    type: "WITHDRAWAL",
                    providerId: provider.id,
                    patientId: provider.id,
                    amount: provider.amount,
                    status: "SUCCESS",
                    paymentMethod: "ONLINE",
                    netPayout: provider.amount,
                    platformCommission: 0,
                    gatewayFee: 0,
                });

                // 2. Clear Pending Balance & Increment Total Earnings
                if (provider.type === "DOCTOR") {
                    await tx.update(doctorProfiles)
                        .set({
                            pendingBalance: 0,
                            totalEarnings: sql`${doctorProfiles.totalEarnings} + ${provider.amount}`
                        })
                        .where(eq(doctorProfiles.userId, provider.id));
                } else {
                    await tx.update(labProfiles)
                        .set({
                            pendingBalance: 0,
                            totalEarnings: sql`${labProfiles.totalEarnings} + ${provider.amount}`
                        })
                        .where(eq(labProfiles.userId, provider.id));
                }

                // 3. Notify User
                await tx.insert(notifications).values({
                    id: uuidv4(),
                    userId: provider.id,
                    title: "Payout Successful",
                    message: `A payout of ৳${provider.amount} has been processed to your registered method.`,
                    type: "PAYMENT",
                });
            });

            console.log(`Processed payout for ${provider.id}: ৳${provider.amount}`);
        }

        return { success: true, count: providers.length };
    } catch (error) {
        console.error("Payout Processing Error:", error);
        return { success: false, error };
    }
}
