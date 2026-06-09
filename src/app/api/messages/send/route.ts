import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { sendSMS } from "@/lib/twilio";

const schema = z.object({
  username: z.string().min(1),
  content: z.string().min(1).max(500),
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

    const { username, content } = parsed.data;

    const user = await prisma.user.findUnique({ where: { username } });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Save message to DB
    await prisma.message.create({
      data: { content, userId: user.id },
    });

    // Deliver via SMS
    const displayName = user.displayName ?? user.username;
    await sendSMS(
      user.phone,
      `📬 New anonymous message for ${displayName}:\n\n"${content}"\n\n— via AnonMsg`
    );

    return NextResponse.json({ success: true });
  } catch (err: unknown) {
    console.error("send message error:", err);
    return NextResponse.json({ error: "Failed to send message" }, { status: 500 });
  }
}
