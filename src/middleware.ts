import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
    function middleware(req) {
        const token = req.nextauth.token;
        const path = req.nextUrl.pathname;

        // Role-based protection
        if (path.startsWith("/patient") && token?.role !== "PATIENT") {
            return NextResponse.redirect(new URL("/auth/login", req.url));
        }
        if (path.startsWith("/doctor") && token?.role !== "DOCTOR") {
            return NextResponse.redirect(new URL("/auth/login", req.url));
        }
        if (path.startsWith("/lab") && token?.role !== "LAB") {
            return NextResponse.redirect(new URL("/auth/login", req.url));
        }
        if (path.startsWith("/admin") && token?.role !== "ADMIN") {
            return NextResponse.redirect(new URL("/auth/login", req.url));
        }

        return NextResponse.next();
    },
    {
        callbacks: {
            authorized: ({ token }) => !!token,
        },
        pages: {
            signIn: "/auth/login",
        },
    }
);

export const config = {
    matcher: [
        "/patient/:path*",
        "/doctor/:path*",
        "/lab/:path*",
        "/admin/:path*",
    ],
};
