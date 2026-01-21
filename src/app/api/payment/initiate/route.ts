import { NextResponse } from "next/server";
import { db } from "@/db";
import { transactions, users, doctorProfiles, labProfiles } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { transactionId } = body;

        const transaction = await db.query.transactions.findFirst({
            where: eq(transactions.id, transactionId),
            with: {
                patient: true,
                provider: {
                    with: {
                        doctorProfile: true,
                        labProfile: true
                    }
                }
            }
        });

        if (!transaction) {
            return NextResponse.json({ error: "Transaction not found" }, { status: 404 });
        }

        // SSLCommerz Sandbox Configuration
        const store_id = process.env.SSLCOMMERZ_STORE_ID;
        const store_passwd = process.env.SSLCOMMERZ_STORE_PASSWORD;
        const is_live = false; // Sandbox

        const formData = new URLSearchParams();
        formData.append("store_id", store_id || "carex65a");
        formData.append("store_passwd", store_passwd || "carex65a@ssl");
        formData.append("total_amount", transaction.amount.toString());
        formData.append("currency", "BDT");
        formData.append("tran_id", transaction.id);
        formData.append("success_url", `${process.env.NEXTAUTH_URL}/api/payment/callback?status=success`);
        formData.append("fail_url", `${process.env.NEXTAUTH_URL}/api/payment/callback?status=fail`);
        formData.append("cancel_url", `${process.env.NEXTAUTH_URL}/api/payment/callback?status=cancel`);
        formData.append("ipn_url", `${process.env.NEXTAUTH_URL}/api/payment/callback?status=ipn`);
        formData.append("cus_name", transaction.patient?.name || "Customer");
        formData.append("cus_email", transaction.patient?.email || "customer@example.com");
        formData.append("cus_phone", transaction.patient?.phone || "01700000000");
        formData.append("shipping_method", "NO");
        formData.append("product_name", "Medical Consultation");
        formData.append("product_category", "Healthcare");
        formData.append("product_profile", "general");

        const response = await fetch(
            is_live ? "https://securepay.sslcommerz.com/gwprocess/v4/api.php" : "https://sandbox.sslcommerz.com/gwprocess/v4/api.php",
            {
                method: "POST",
                body: formData,
            }
        );

        const data = await response.json();

        if (data.status === "SUCCESS") {
            return NextResponse.json({ url: data.GatewayPageURL });
        } else {
            return NextResponse.json({ error: "SSLCommerz Initiation Failed", details: data }, { status: 400 });
        }

    } catch (error) {
        console.error("Payment Init Error:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
