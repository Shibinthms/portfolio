import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, message } = body;

    // Basic server-side validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Standard logging for the submission (in production, this would send an email via Resend/SendGrid/etc.)
    console.log(`[Contact Form Submission]
Name: ${name}
Email: ${email}
Message: ${message}`);

    // Simulate database/API delay (e.g. 500ms)
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error("Error in contact route:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
