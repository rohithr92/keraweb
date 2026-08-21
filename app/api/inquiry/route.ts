import { NextResponse } from "next/server";
import { volumeOptions } from "@/lib/content";

type InquiryBody = {
  company?: string;
  country?: string;
  email?: string;
  phone?: string;
  volume?: string;
  message?: string;
};

export async function POST(request: Request) {
  let body: InquiryBody;

  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const company = body.company?.trim() ?? "";
  const country = body.country?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const volume = body.volume?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!company || !country || !email) {
    return NextResponse.json(
      { error: "Company, country, and email are required." },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  if (volume && !(volumeOptions as readonly string[]).includes(volume)) {
    return NextResponse.json({ error: "Invalid volume selection." }, { status: 400 });
  }

  // Email/SMTP wiring comes later — log for now so the flow is verifiable in development.
  console.info("[wholesale-inquiry]", {
    company,
    country,
    email,
    phone,
    volume,
    message,
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
