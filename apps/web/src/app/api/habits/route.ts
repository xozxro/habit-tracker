import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { habits, completions } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  const allHabits = await db
    .select()
    .from(habits)
    .where(eq(habits.archived, false))
    .orderBy(desc(habits.createdAt));

  // Get all completions for each habit
  const allCompletions = await db.select().from(completions);

  const completionMap = new Map<number, string[]>();
  for (const c of allCompletions) {
    if (!completionMap.has(c.habitId)) {
      completionMap.set(c.habitId, []);
    }
    completionMap.get(c.habitId)!.push(c.date);
  }

  const result = allHabits.map((h) => ({
    ...h,
    completions: completionMap.get(h.id) || [],
  }));

  return NextResponse.json(result);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, icon, frequency, color } = body;

  if (!name?.trim()) {
    return NextResponse.json({ error: "Name is required" }, { status: 400 });
  }

  const result = await db
    .insert(habits)
    .values({
      name: name.trim(),
      icon: icon || "✅",
      frequency: frequency || "daily",
      color: color || "#6366f1",
    })
    .returning();

  return NextResponse.json(result[0], { status: 201 });
}
