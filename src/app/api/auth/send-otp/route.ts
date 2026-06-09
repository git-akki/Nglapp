import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendVerificationCode } from "@/lib/twilio";

const schema = z.object({
  phone: z.string().regex(/^\+[1-9]\d{7,14}$/, "Phone must be in E.164 format (e.g. +15550001234)"),
  username: z.string().min(3).max(30).regex(/^[a-z0-9_]+$/).optional(),
  displayName: z.string().max(50).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0].message },
        { status: 400 }
      );
    }

    const { phone, username, displayName } = parsed.data;

    // If username provided, create/update user record
    if (username) {
      const existing = await prisma.user.findUnique({ where: { username } });
      if (existing && existing.phone !== phone) {
        return NextResponse.json({ error: "Username already taken" }, { status: 409 });
      }

      await prisma.user.upsert({
        where: { phone },
        create: { phone, username, displayName: displayName ?? null },
        update: { displayName: displayName ?? undefined },
      });
    } else {
      // Login flow: user must already exist
      const user = await prisma.user.findUnique({ where: { phone } });
      if (!user) {
        return NextResponse.json(
          { error: "No account found with this phone number" },
          { status: 404 }
        );
      }
    }

    await sendVerificationCode(phone);
    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    console.error("send-otp error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
