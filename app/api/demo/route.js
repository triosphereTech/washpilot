import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, code, phone, city, business } = body || {};

    if (!name || !email || !phone || !city || !business) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 }
      );
    }

    // TODO: forward to your backend, e.g.
    // await fetch(`${process.env.API_BASE_URL}/api/demo-request`, {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({ name, email, phone: `${code}${phone}`, city, business }),
    // });

    console.log("Demo request:", { name, email, phone: `${code}${phone}`, city, business });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, message: "Could not save the request." },
      { status: 500 }
    );
  }
}
