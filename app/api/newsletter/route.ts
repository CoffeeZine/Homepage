import { NextRequest, NextResponse } from "next/server";
import { getAdminDb } from "../../../lib/firebaseAdmin";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const rawEmail = typeof body?.email === "string" ? body.email.trim() : "";

    if (!EMAIL_REGEX.test(rawEmail) || rawEmail.length > 254) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const email = rawEmail.toLowerCase();
    const adminDb = await getAdminDb();

    if (!adminDb) {
      return NextResponse.json({
        ok: true,
        persisted: false,
        email,
        message:
          "Subscribed in preview mode. Add Firebase Admin credentials to save subscribers to Firestore.",
      });
    }

    const { FieldValue } = await import("firebase-admin/firestore");
    await adminDb.collection("subscribers").doc(email).set(
      {
        email,
        source: "homepage",
        subscribedAt: FieldValue.serverTimestamp(),
      },
      { merge: true }
    );

    return NextResponse.json({
      ok: true,
      persisted: true,
      email,
      message: "Thanks for subscribing! Watch your inbox for 10% off.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process subscription right now." },
      { status: 500 }
    );
  }
}
