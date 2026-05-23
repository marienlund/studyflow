"use client";

import { useState, useMemo } from "react";
import { useHomework } from "../hooks/useHomework";
import Stats from "../components/Stats";
import HomeworkCard from "../components/HomeworkCard";
import HomeworkForm from "../components/HomeworkForm";
import type { Homework, FilterSubject } from "../types";

export default function Home() {
  const { items, loaded, addHomework, updateHomework, deleteHomework, toggleDone } =
    useHomework();
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState<Homework | null>(null);
  const [filter, setFilter] = useState<FilterSubject>("alle");
  const [showDone, setShowDone] = useState(true);

  // Get unique subjects
  const subjects = useMemo(
    () => [...new Set(items.map((i) => i.subject))].sort(),
    [items]
  );

  // Filter + sort
  const filtered = useMemo(() => {
    let result = [...items];

    if (filter !== "alle") {
      result = result.filter((i) => i.subject === filter);
    }
    if (!showDone) {
      result = result.filter((i) => !i.done);
    }

    // Sort: not-done first (by deadline asc), then done (by deadline desc)
    result.sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      return a.deadline.localeCompare(b.deadline);
    });

    return result;
  }, [items, filter, showDone]);

  const handleSubmit = (data: { subject: string; description: string; deadline: string }) => {
    if (editItem) {
      updateHomework(editItem.id, data);
    } else {
      addHomework(data);
    }
    setShowForm(false);
    setEditItem(null);
  };

  const handleEdit = (item: Homework) => {
    setEditItem(item);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditItem(null);
  };

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[var(--color-accent)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="max-w-2xl mx-auto px-4 py-6 pb-24">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          📚 StudyFlow
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)] mt-1">
          Hold styr på dine lektier
        </p>
      </div>

      {/* Stats */}
      <div className="mb-6">
        <Stats items={items} />
      </div>

      {/* Filters */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setFilter("alle")}
          className={`px-3 py-1.5 rounded-full text-sm transition-all touch-manipulation
            ${filter === "alle"
              ? "bg-[var(--color-accent)] text-white"
              : "bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]"
            }`}
        >
          Alle
        </button>
        {subjects.map((s) => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-sm transition-all touch-manipulation
              ${filter === s
                ? "bg-[var(--color-accent)] text-white"
                : "bg-[var(--color-bg-card)] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]"
              }`}
          >
            {s}
          </button>
        ))}
        <div className="ml-auto">
          <button
            onClick={() => setShowDone(!showDone)}
            className={`px-3 py-1.5 rounded-full text-xs transition-all touch-manipulation
              ${showDone
                ? "bg-[var(--color-bg-card)] text-[var(--color-text-muted)]"
                : "bg-[var(--color-success)]/20 text-[var(--color-success)]"
              }`}
          >
            {showDone ? "Skjul færdige" : "Vis færdige"}
          </button>
        </div>
      </div>

      {/* Homework list */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-4xl mb-3">🎉</div>
            <p className="text-[var(--color-text-secondary)]">
              {items.length === 0
                ? "Ingen lektier endnu — tilføj din første!"
                : "Ingen lektier matcher filteret"}
            </p>
          </div>
        ) : (
          filtered.map((item) => (
            <HomeworkCard
              key={item.id}
              item={item}
              onToggle={toggleDone}
              onDelete={deleteHomework}
              onEdit={handleEdit}
            />
          ))
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => setShowForm(true)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-[var(--color-accent)] text-white 
          shadow-lg shadow-[var(--color-accent-glow)] flex items-center justify-center text-2xl
          hover:brightness-110 active:scale-95 transition-all touch-manipulation z-40"
        aria-label="Tilføj opgave"
      >
        +
      </button>

      {/* Modal */}
      {showForm && (
        <HomeworkForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          editItem={editItem}
        />
      )}
    </main>
  );
}
