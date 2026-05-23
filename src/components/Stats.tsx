"use client";

import type { Homework } from "../types";

interface StatsProps {
  items: Homework[];
}

export default function Stats({ items }: StatsProps) {
  const today = new Date().toISOString().split("T")[0];
  const total = items.length;
  const done = items.filter((i) => i.done).length;
  const overdue = items.filter((i) => !i.done && i.deadline < today).length;
  const upcoming = items.filter((i) => !i.done && i.deadline >= today).length;

  const stats = [
    { label: "Total", value: total, color: "text-[var(--color-accent-light)]" },
    { label: "Færdige", value: done, color: "text-[var(--color-success)]" },
    { label: "Kommende", value: upcoming, color: "text-[var(--color-warning)]" },
    { label: "Overskredet", value: overdue, color: "text-[var(--color-danger)]" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {stats.map((s) => (
        <div
          key={s.label}
          className="bg-[var(--color-bg-card)] rounded-2xl p-4 text-center border border-white/5"
        >
          <div className={`text-3xl font-bold ${s.color}`}>{s.value}</div>
          <div className="text-sm text-[var(--color-text-secondary)] mt-1">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
}
