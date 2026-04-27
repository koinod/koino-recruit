import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  persistApplication,
  sendConfirmationEmail,
  notifyTelegram,
  type Application,
} from "@/lib/notify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ApplicationSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(200),
  phone: z.string().min(7).max(40),
  state: z.string().min(2).max(4),
  license_status: z.enum([
    "Licensed Life & Health",
    "Licensed Life only",
    "Studying for the exam",
    "Not yet licensed",
  ]),
  years_experience: z.string().min(1).max(8),
  current_agency: z.string().max(200).optional().default(""),
  why: z.string().min(5).max(4000),
  referral_source: z.string().max(200).optional().default(""),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body" },
      { status: 400 }
    );
  }

  const parsed = ApplicationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: "Validation failed",
        issues: parsed.error.flatten(),
      },
      { status: 422 }
    );
  }

  const app: Application = {
    ...parsed.data,
    submitted_at: new Date().toISOString(),
    ip:
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
      req.headers.get("x-real-ip") ||
      undefined,
    user_agent: req.headers.get("user-agent") || undefined,
  };

  // Persist (best-effort — don't block on FS errors in serverless)
  try {
    await persistApplication(app);
  } catch (e) {
    console.warn("[apply] persist failed:", e);
  }

  // Fire side effects but don't block on partial failure
  const [emailRes, tgRes] = await Promise.allSettled([
    sendConfirmationEmail(app),
    notifyTelegram(app),
  ]);

  if (emailRes.status === "rejected")
    console.warn("[apply] email rejected:", emailRes.reason);
  if (tgRes.status === "rejected")
    console.warn("[apply] telegram rejected:", tgRes.reason);

  return NextResponse.json({
    ok: true,
    next_step_url: "/welcome",
  });
}

export async function GET() {
  return NextResponse.json({ ok: true, route: "apply", method: "POST" });
}
