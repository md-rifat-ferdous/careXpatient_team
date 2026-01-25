import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { doctorProfiles, labProfiles } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function POST() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
        return NextResponse.json({ error: "Unauthorized - Admin only" }, { status: 401 });
    }

    try {
        // Update all doctor profiles with 0 consultation fee to default fees
        const updatedDoctors = await db.update(doctorProfiles)
            .set({
                consultationFee: 500,
                videoFee: 750
            })
            .where(eq(doctorProfiles.consultationFee, 0));

        // Update all lab profiles with 0 test fee to default
        const updatedLabs = await db.update(labProfiles)
            .set({
                pendingBalance: 0 // Ensure they start from 0
            })
            .where(eq(labProfiles.pendingBalance, null));

        return NextResponse.json({
            message: "Fees updated successfully",
            details: {
                doctorsUpdated: updatedDoctors.rowsAffected,
                labsUpdated: updatedLabs.rowsAffected
            }
        });
    } catch (error) {
        console.error("Update Fees Error:", error);
        return NextResponse.json({ error: String(error) }, { status: 500 });
    }
}
