import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { completions } from "@/lib/schema";
import { eq, and } from "drizzle-orm";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json();
  const { date } = body;

  if (!date) {
    return NextResponse.json({ error: "Date is required" }, { status: 400 });
  }

  const habitId = parseInt(id);

  // Toggle: check if already completed
  const existing = await db
    .select()
    .from(completions)
    .where(and(eq(completions.habitId, habitId), eq(completions.date, date)));

  if (existing.length > 0) {
    // Remove completion (toggle off)
    await db
      .delete(completions)
      .where(and(eq(completions.habitId, habitId), eq(completions.date, date)));
    return NextResponse.json({ toggled: "off", date });
  } else {
    // Add completion (toggle on)
    await db.insert(completions).values({ habitId, date });
    return NextResponse.json({ toggled: "on", date });
  }
}
