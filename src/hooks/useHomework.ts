"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import type { Homework } from "../types";

const STORAGE_KEY = "studyflow-homework";

function loadHomework(): Homework[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveHomework(items: Homework[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

// Simple flag to know we're on the client
function useHydrated() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export function useHomework() {
  const hydrated = useHydrated();
  const [items, setItems] = useState<Homework[]>(() => loadHomework());

  // Persist whenever items change (but only after hydration)
  useEffect(() => {
    if (hydrated) saveHomework(items);
  }, [items, hydrated]);

  const addHomework = useCallback(
    (hw: Omit<Homework, "id" | "done" | "createdAt">) => {
      const newItem: Homework = {
        ...hw,
        id: crypto.randomUUID(),
        done: false,
        createdAt: new Date().toISOString(),
      };
      setItems((prev) => [...prev, newItem]);
    },
    []
  );

  const updateHomework = useCallback(
    (id: string, updates: Partial<Omit<Homework, "id" | "createdAt">>) => {
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
      );
    },
    []
  );

  const deleteHomework = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toggleDone = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  }, []);

  return { items, loaded: hydrated, addHomework, updateHomework, deleteHomework, toggleDone };
}
