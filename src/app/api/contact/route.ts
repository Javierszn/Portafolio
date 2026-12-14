import { profile } from "@/data/portfolio";
import { composeContact, readContact } from "@/lib/contact";

export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") === "cross-site" || !request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ status: "invalid" }, { status: 400 });
  }

  let payload: unknown;
  try {
    const body = await request.text();
    if (body.length > 12_000) return Response.json({ status: "invalid" }, { status: 413 });
    payload = JSON.parse(body);
  } catch {
    return Response.json({ status: "invalid" }, { status: 400 });
  }

  const values = readContact(payload);
  if (!values) return Response.json({ status: "invalid" }, { status: 400 });

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !sender) return Response.json({ status: "draft" });

  const { subject, body } = composeContact(values);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: sender, to: [profile.email], reply_to: values.email, subject, text: body }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return Response.json({ status: "sent" });
  } catch {
    return Response.json({ status: "error" }, { status: 502 });
  }

  return Response.json({ status: "error" }, { status: 502 });
}
