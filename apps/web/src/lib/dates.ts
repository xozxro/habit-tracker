/** Get YYYY-MM-DD string for a date */
export function toDateStr(d: Date): string {
  return d.toISOString().split("T")[0];
}

/** Get today as YYYY-MM-DD */
export function today(): string {
  return toDateStr(new Date());
}

/** Get array of date strings for the last N days */
export function lastNDays(n: number): string[] {
  const dates: string[] = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    dates.push(toDateStr(d));
  }
  return dates;
}

/** Calculate current streak from completion dates */
export function currentStreak(completedDates: Set<string>): number {
  let streak = 0;
  const d = new Date();
  // Check if today is done; if not, start from yesterday
  if (!completedDates.has(toDateStr(d))) {
    d.setDate(d.getDate() - 1);
  }
  while (completedDates.has(toDateStr(d))) {
    streak++;
    d.setDate(d.getDate() - 1);
  }
  return streak;
}

/** Calculate longest streak */
export function longestStreak(completedDates: string[]): number {
  if (completedDates.length === 0) return 0;
  const sorted = [...completedDates].sort();
  let longest = 1;
  let current = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1]);
    const curr = new Date(sorted[i]);
    const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      current++;
      longest = Math.max(longest, current);
    } else {
      current = 1;
    }
  }
  return longest;
}
