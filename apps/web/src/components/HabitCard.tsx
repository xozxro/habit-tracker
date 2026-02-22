"use client";

import { cn } from "@/lib/cn";
import { StreakGrid } from "./StreakGrid";
import { currentStreak, longestStreak, today } from "@/lib/dates";

interface HabitWithCompletions {
  id: number;
  name: string;
  icon: string;
  frequency: string;
  color: string;
  completions: string[];
}

interface HabitCardProps {
  habit: HabitWithCompletions;
  onToggle: (habitId: number, date: string) => void;
  onDelete: (habitId: number) => void;
}

export function HabitCard({ habit, onToggle, onDelete }: HabitCardProps) {
  const completedSet = new Set(habit.completions);
  const todayStr = today();
  const isDoneToday = completedSet.has(todayStr);
  const streak = currentStreak(completedSet);
  const longest = longestStreak(habit.completions);

  // Completion rate (last 30 days)
  const last30 = new Set<string>();
  const d = new Date();
  for (let i = 0; i < 30; i++) {
    last30.add(d.toISOString().split("T")[0]);
    d.setDate(d.getDate() - 1);
  }
  const completedIn30 = habit.completions.filter((c) => last30.has(c)).length;
  const rate = Math.round((completedIn30 / 30) * 100);

  return (
    <div className="bg-glass border border-glass-border rounded-2xl p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{habit.icon}</span>
          <div>
            <h3 className="text-sm font-semibold text-white">{habit.name}</h3>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">{habit.frequency}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Today's toggle */}
          <button
            onClick={() => onToggle(habit.id, todayStr)}
            className={cn(
              "px-3 py-1.5 rounded-lg text-xs font-medium transition-all border",
              isDoneToday
                ? "text-white border-transparent"
                : "bg-glass text-slate-400 border-glass-border hover:border-white/20"
            )}
            style={isDoneToday ? { backgroundColor: habit.color } : undefined}
          >
            {isDoneToday ? "✓ Done" : "Mark Done"}
          </button>

          <button
            onClick={() => onDelete(habit.id)}
            className="p-1.5 rounded-lg text-slate-600 hover:text-danger transition-colors"
            title="Delete habit"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="flex gap-6">
        <div>
          <p className="text-2xl font-bold text-white">{streak}</p>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider">Current Streak</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-slate-400">{longest}</p>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider">Best Streak</p>
        </div>
        <div>
          <p className="text-2xl font-bold" style={{ color: habit.color }}>{rate}%</p>
          <p className="text-[10px] text-slate-500 uppercase tracking-wider">30d Rate</p>
        </div>
      </div>

      {/* Streak grid */}
      <StreakGrid
        completedDates={completedSet}
        color={habit.color}
        habitId={habit.id}
        onToggle={onToggle}
      />
    </div>
  );
}
