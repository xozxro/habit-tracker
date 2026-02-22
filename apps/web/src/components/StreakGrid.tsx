"use client";

import { cn } from "@/lib/cn";
import { lastNDays, today } from "@/lib/dates";

interface StreakGridProps {
  completedDates: Set<string>;
  color: string;
  habitId: number;
  onToggle: (habitId: number, date: string) => void;
}

export function StreakGrid({ completedDates, color, habitId, onToggle }: StreakGridProps) {
  const days = lastNDays(49); // 7 weeks
  const todayStr = today();

  // Group into weeks (7 days each)
  const weeks: string[][] = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="flex gap-1">
      {weeks.map((week, wi) => (
        <div key={wi} className="flex flex-col gap-1">
          {week.map((date) => {
            const isCompleted = completedDates.has(date);
            const isToday = date === todayStr;
            const isFuture = date > todayStr;

            return (
              <button
                key={date}
                onClick={() => !isFuture && onToggle(habitId, date)}
                disabled={isFuture}
                title={`${date}${isCompleted ? " ✓" : ""}`}
                className={cn(
                  "streak-cell w-4 h-4 rounded-sm transition-all",
                  isFuture && "opacity-20 cursor-not-allowed",
                  isToday && !isCompleted && "ring-1 ring-white/30",
                  isCompleted ? "pop-in" : "bg-white/5 hover:bg-white/10"
                )}
                style={isCompleted ? { backgroundColor: color } : undefined}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}
