import { NextResponse } from "next/server";
import { db } from "@/db";
import { transactions } from "@/db/schema";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || !session.user || (session.user.role !== "DOCTOR" && session.user.role !== "LAB")) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const body = await request.json();
        const { bookingId, amount, type } = body;

        const platformCommission = Math.round(amount * 0.15);
        const netPayout = amount - platformCommission;

        // 2. Create Cash Transaction
        await db.insert(transactions).values({
            id: uuidv4(),
            type: type === "DOCTOR" ? "APPOINTMENT" : "LAB_TEST",
            bookingId: bookingId,
            patientId: "MANUAL",
            providerId: session.user.id,
            amount: amount,
            platformCommission,
            gatewayFee: 0,
            netPayout,
            paymentMethod: "CASH",
            status: "PAID",
        });

        return NextResponse.json({ success: true });

    } catch (error) {
        console.error("Cash Log Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
