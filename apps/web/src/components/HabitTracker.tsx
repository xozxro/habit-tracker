"use client";

import { useState, useEffect, useCallback } from "react";
import { HabitCard } from "./HabitCard";
import { AddHabitForm } from "./AddHabitForm";
import { today } from "@/lib/dates";

interface HabitWithCompletions {
  id: number;
  name: string;
  icon: string;
  frequency: string;
  color: string;
  completions: string[];
}

export function HabitTracker() {
  const [mounted, setMounted] = useState(false);
  const [habits, setHabits] = useState<HabitWithCompletions[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  const fetchHabits = useCallback(async () => {
    const res = await fetch("/api/habits");
    setHabits(await res.json());
  }, []);

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { if (mounted) fetchHabits(); }, [mounted, fetchHabits]);

  async function handleToggle(habitId: number, date: string) {
    // Optimistic update
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== habitId) return h;
        const has = h.completions.includes(date);
        return {
          ...h,
          completions: has
            ? h.completions.filter((d) => d !== date)
            : [...h.completions, date],
        };
      })
    );

    await fetch(`/api/habits/${habitId}/completions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ date }),
    });
  }

  async function handleDelete(habitId: number) {
    setHabits((prev) => prev.filter((h) => h.id !== habitId));
    await fetch(`/api/habits/${habitId}`, { method: "DELETE" });
  }

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const todayStr = today();
  const completedToday = habits.filter((h) =>
    h.completions.includes(todayStr)
  ).length;

  return (
    <main className="min-h-screen py-10 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">🔥 Habits</h1>
            <p className="text-sm text-slate-500 mt-1">
              {completedToday}/{habits.length} done today
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-accent hover:bg-accent-hover text-white transition-all"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            New Habit
          </button>
        </div>

        {/* Today's progress bar */}
        {habits.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
              <span>Today&apos;s Progress</span>
              <span>{Math.round((completedToday / habits.length) * 100)}%</span>
            </div>
            <div className="h-2 bg-glass rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${(completedToday / habits.length) * 100}%`,
                  background: "linear-gradient(90deg, #6366f1, #22c55e)",
                }}
              />
            </div>
          </div>
        )}

        {/* Habits */}
        <div className="space-y-4">
          {habits.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-4xl mb-3">🎯</p>
              <p className="text-slate-500 text-sm">No habits yet. Create one to start tracking!</p>
            </div>
          ) : (
            habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onToggle={handleToggle}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs text-slate-700">Built with ♥ by Cipher</p>
        </div>
      </div>

      {showAddForm && (
        <AddHabitForm
          onAdd={fetchHabits}
          onClose={() => setShowAddForm(false)}
        />
      )}
    </main>
  );
}
