import { NextResponse } from "next/server"
import { getAdminAuth } from "@/lib/firebase-admin"

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
    try {
        const body = await request.json().catch(() => null);

        if (!body || !body.email) {
            return NextResponse.json({ error: "Email is required" }, { status: 400 })
        }

        const { email } = body;

        try {
            const adminAuth = getAdminAuth()
            await adminAuth.getUserByEmail(email)
            // If we get here, the user exists
            return NextResponse.json({ exists: true })
        } catch (error: any) {
            if (error.code === 'auth/user-not-found') {
                return NextResponse.json({ exists: false })
            }
            console.error("Firebase Admin Error:", error);
            throw error // Re-throw to be caught by outer block
        }
    } catch (error: any) {
        console.error("Check user API error:", error)
        return NextResponse.json({
            error: "Internal Server Error",
            details: error.message
        }, { status: 500 })
    }
}
