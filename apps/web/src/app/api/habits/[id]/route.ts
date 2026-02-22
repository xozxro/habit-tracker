import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { habits, completions } from "@/lib/schema";
import { eq } from "drizzle-orm";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const numId = parseInt(id);

  // Delete completions first
  await db.delete(completions).where(eq(completions.habitId, numId));
  const result = await db.delete(habits).where(eq(habits.id, numId)).returning();

  if (result.length === 0) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ deleted: true });
}
