"use client";

import { useState } from "react";
import type { Homework } from "../types";
import { getSubjectColor } from "../types";

interface Props {
  item: Homework;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (item: Homework) => void;
}

function formatDeadline(dateStr: string): string {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const deadline = new Date(dateStr + "T00:00:00");
  const diffMs = deadline.getTime() - today.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "I dag";
  if (diffDays === 1) return "I morgen";
  if (diffDays === -1) return "I går";
  if (diffDays < -1) return `${Math.abs(diffDays)} dage siden`;
  if (diffDays <= 7) return `Om ${diffDays} dage`;

  return new Date(dateStr).toLocaleDateString("da-DK", {
    day: "numeric",
    month: "short",
  });
}

function deadlineUrgency(dateStr: string, done: boolean): string {
  if (done) return "text-[var(--color-text-muted)]";
  const today = new Date().toISOString().split("T")[0];
  if (dateStr < today) return "text-[var(--color-danger)]";
  if (dateStr === today) return "text-[var(--color-warning)]";
  return "text-[var(--color-text-secondary)]";
}

export default function HomeworkCard({ item, onToggle, onDelete, onEdit }: Props) {
  const [justToggled, setJustToggled] = useState(false);
  const colors = getSubjectColor(item.subject);

  const handleToggle = () => {
    setJustToggled(true);
    onToggle(item.id);
    setTimeout(() => setJustToggled(false), 400);
  };

  return (
    <div
      className={`group bg-[var(--color-bg-card)] rounded-2xl p-4 border border-white/5 
        transition-all duration-200 hover:border-white/10 hover:bg-[var(--color-bg-hover)]
        ${item.done ? "opacity-60" : ""}`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <button
          onClick={handleToggle}
          className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-full border-2 
            flex items-center justify-center transition-all duration-200
            active:scale-90 touch-manipulation"
          style={{
            borderColor: item.done ? "var(--color-success)" : "var(--color-text-muted)",
            backgroundColor: item.done ? "var(--color-success)" : "transparent",
          }}
          aria-label={item.done ? "Marker som ikke færdig" : "Marker som færdig"}
        >
          {item.done && (
            <svg
              className={justToggled ? "check-pop" : ""}
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
            >
              <path
                d="M2.5 7L5.5 10L11.5 4"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-medium border ${colors.bg} ${colors.text} ${colors.border}`}
            >
              {item.subject}
            </span>
            <span className={`text-xs ${deadlineUrgency(item.deadline, item.done)}`}>
              {formatDeadline(item.deadline)}
            </span>
          </div>
          <p
            className={`mt-1.5 text-sm leading-relaxed relative ${
              item.done
                ? "text-[var(--color-text-muted)] line-through"
                : "text-[var(--color-text-primary)]"
            }`}
          >
            {item.description}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 sm:transition-opacity">
          <button
            onClick={() => onEdit(item)}
            className="p-2 rounded-lg hover:bg-white/5 text-[var(--color-text-muted)] 
              hover:text-[var(--color-text-primary)] transition-colors touch-manipulation"
            aria-label="Rediger"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M11.13 1.87a1.975 1.975 0 0 1 2.793 2.793L5.414 13.172 1.5 14.5l1.328-3.914L11.13 1.87Z" />
            </svg>
          </button>
          <button
            onClick={() => onDelete(item.id)}
            className="p-2 rounded-lg hover:bg-red-500/10 text-[var(--color-text-muted)] 
              hover:text-[var(--color-danger)] transition-colors touch-manipulation"
            aria-label="Slet"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm-7-1a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1H14a.5.5 0 0 1 0 1h-.5l-.8 8.5a2 2 0 0 1-2 1.8H5.3a2 2 0 0 1-2-1.8L2.5 5.5H2a.5.5 0 0 1 0-1h1.5Zm1.5 0h5l-.7 8.2a1 1 0 0 1-1 .8H5.7a1 1 0 0 1-1-.8L4 4.5H3.6l.7 8.5a1 1 0 0 0 1 .9h5.4a1 1 0 0 0 1-.9l.7-8.5H12l-.8 8.5a2 2 0 0 1-2 1.5H5.3a2 2 0 0 1-2-1.5L2.6 5.5H2.5h1ZM6 3h4a.5.5 0 0 0 0-1H6a.5.5 0 0 0 0 1Z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
