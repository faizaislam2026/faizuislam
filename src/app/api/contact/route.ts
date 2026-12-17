import { NextResponse } from "next/server";
import { Resend } from "resend";
import { validate, esc, type ContactInput } from "@/lib/validation";

const hits = new Map<string, number[]>(); // simple per-instance rate limit
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "anon";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((x) => now - x < 600_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  hits.set(ip, [...recent, now]);

  let d: Partial<ContactInput>;
  try { d = await req.json(); } catch { return NextResponse.json({ error: "Bad request" }, { status: 400 }); }
  if (d.website) return NextResponse.json({ ok: true }); // honeypot: bots fill this
  const bad = validate(d);
  if (bad) return NextResponse.json({ error: bad }, { status: 400 });

  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ error: "Email is not configured" }, { status: 503 });
  try {
    const { error } = await new Resend(key).emails.send({
      from: "Portfolio <onboarding@resend.dev>",
      to: process.env.CONTACT_EMAIL ?? "faizaislam2976@gmail.com",
      replyTo: d.email!,
      subject: `[Portfolio] ${d.subject}`.slice(0, 200),
      html: `<p><b>${esc(d.name!)}</b> (${esc(d.email!)})</p><p>Service: ${esc(d.service ?? "")}</p><p>${esc(d.message!).replace(/\n/g, "<br>")}</p>`,
    });
    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to send" }, { status: 502 });
  }
}
