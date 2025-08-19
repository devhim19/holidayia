import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = await req.json();
  if (!email) return new NextResponse("Email required", { status: 400 });

  // If BUTTONDOWN_API_KEY env is present, forward to Buttondown
  if (process.env.BUTTONDOWN_API_KEY) {
    try {
      const r = await fetch("https://api.buttondown.email/v1/subscribers", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Token ${process.env.BUTTONDOWN_API_KEY}`
        },
        body: JSON.stringify({ email })
      });
      if (!r.ok) throw new Error("Upstream error");
      return NextResponse.json({ ok: true });
    } catch (e) {
      return new NextResponse("Newsletter provider error", { status: 502 });
    }
  }

  // Fallback: pretend success (demo); in production set up Buttondown/Mailchimp
  return NextResponse.json({ ok: true });
}
