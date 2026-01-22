import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/db";
import { labTests, users } from "@/db/schema";
import { v4 as uuidv4 } from "uuid";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);

        if (!session || session.user.role !== "LAB") {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const body = await req.json();
        const { patientName, patientEmail, patientPhone, testName, price, testDate } = body;

        // Create or find patient (simplified - you can extend this)
        const patientId = uuidv4();

        // Insert test record
        const testId = uuidv4();
        await db.insert(labTests).values({
            id: testId,
            patientId: patientId,
            labId: session.user.id,
            testName: testName,
            testDate: new Date(testDate),
            status: "PENDING",
            price: parseFloat(price),
            result: null,
        });

        return NextResponse.json(
            { message: "Test created successfully", testId },
            { status: 201 }
        );
    } catch (error) {
        console.error("Error creating test:", error);
        return NextResponse.json(
            { message: "Internal server error" },
            { status: 500 }
        );
    }
}
