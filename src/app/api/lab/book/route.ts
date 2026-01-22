import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { labTests, transactions } from "@/db/schema";
import { createId } from "@paralleldrive/cuid2";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "PATIENT") {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { tests: selectedTests, homeCollection, total } = body;

        if (!selectedTests || !Array.isArray(selectedTests) || selectedTests.length === 0) {
            return NextResponse.json({ message: "No tests selected" }, { status: 400 });
        }

        // Get the first lab user (you can modify this logic to select a specific lab)
        const lab = await db.query.users.findFirst({
            where: (users, { eq }) => eq(users.role, "LAB"),
        });

        if (!lab) {
            return NextResponse.json({ message: "No lab available" }, { status: 404 });
        }

        console.log("[BOOKING] Assigning tests to lab ID:", lab.id);

        // Calculate financial breakdown
        const platformCommission = total * 0.15; // 15%
        const gatewayFee = total * 0.025; // 2.5%
        const netPayout = total - platformCommission - gatewayFee;

        // Create lab test bookings
        const bookingPromises = selectedTests.map((test: any) =>
            db.insert(labTests).values({
                id: createId(),
                patientId: session.user.id,
                labId: lab.id,
                testName: test.name,
                testDate: new Date(),
                status: "PENDING",
                price: parseFloat(test.price),
            })
        );

        await Promise.all(bookingPromises);
        console.log("[BOOKING] Successfully created", selectedTests.length, "test bookings for lab:", lab.id);

        // Create transaction record
        const transactionId = createId();
        await db.insert(transactions).values({
            id: transactionId,
            type: "LAB_TEST",
            patientId: session.user.id,
            providerId: lab.id,
            amount: total,
            platformCommission,
            gatewayFee,
            netPayout,
            status: "SUCCESS", // Change to PENDING if integrating with payment gateway
            paymentMethod: "ONLINE",
        });

        return NextResponse.json({
            message: "Lab tests booked successfully",
            transactionId,
            testCount: selectedTests.length,
        }, { status: 201 });

    } catch (error) {
        console.error("Error booking lab tests:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
