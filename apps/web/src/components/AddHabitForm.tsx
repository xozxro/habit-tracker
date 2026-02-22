"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

const EMOJI_OPTIONS = ["✅", "💪", "📚", "🏃", "💧", "🧘", "💤", "🎯", "✍️", "🎸", "🥗", "💊"];
const COLOR_OPTIONS = ["#6366f1", "#3b82f6", "#22c55e", "#f59e0b", "#ef4444", "#ec4899", "#8b5cf6", "#06b6d4"];

interface AddHabitFormProps {
  onAdd: () => void;
  onClose: () => void;
}

export function AddHabitForm({ onAdd, onClose }: AddHabitFormProps) {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("✅");
  const [frequency, setFrequency] = useState<"daily" | "weekly">("daily");
  const [color, setColor] = useState("#6366f1");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || loading) return;

    setLoading(true);
    try {
      const res = await fetch("/api/habits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), icon, frequency, color }),
      });
      if (res.ok) {
        onAdd();
        onClose();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        className="bg-[#111118] border border-glass-border rounded-2xl p-6 w-full max-w-md space-y-5 shadow-2xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-white">New Habit</h2>
          <button type="button" onClick={onClose} className="text-slate-500 hover:text-white transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Habit name..."
          className="glass-input w-full px-4 py-3 text-sm"
          autoFocus
          required
        />

        {/* Icon picker */}
        <div>
          <label className="text-xs text-slate-400 mb-2 block">Icon</label>
          <div className="flex flex-wrap gap-2">
            {EMOJI_OPTIONS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => setIcon(emoji)}
                className={cn(
                  "w-10 h-10 rounded-lg text-lg flex items-center justify-center transition-all border",
                  icon === emoji
                    ? "bg-glass-strong border-accent/50 scale-110"
                    : "bg-glass border-transparent hover:border-glass-border"
                )}
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* Color picker */}
        <div>
          <label className="text-xs text-slate-400 mb-2 block">Color</label>
          <div className="flex gap-2">
            {COLOR_OPTIONS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={cn(
                  "w-8 h-8 rounded-full transition-all border-2",
                  color === c ? "border-white scale-110" : "border-transparent hover:scale-105"
                )}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        {/* Frequency */}
        <div>
          <label className="text-xs text-slate-400 mb-2 block">Frequency</label>
          <div className="flex gap-2">
            {(["daily", "weekly"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFrequency(f)}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium border transition-all capitalize",
                  frequency === f
                    ? "bg-accent/20 text-accent border-accent/30"
                    : "bg-glass text-slate-400 border-glass-border hover:text-white"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-lg text-sm text-slate-400 border border-glass-border hover:bg-glass transition-all"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!name.trim() || loading}
            className={cn(
              "flex-1 px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
              "bg-accent hover:bg-accent-hover text-white",
              "disabled:opacity-40 disabled:cursor-not-allowed"
            )}
          >
            {loading ? "Creating..." : "Create Habit"}
          </button>
        </div>
      </form>
    </div>
  );
}
