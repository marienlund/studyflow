"use client";

import { useState } from "react";
import type { Homework } from "../types";

interface Props {
  onSubmit: (data: { subject: string; description: string; deadline: string }) => void;
  onCancel: () => void;
  editItem?: Homework | null;
}

const COMMON_SUBJECTS = [
  "Matematik",
  "Dansk",
  "Engelsk",
  "Fysik",
  "Kemi",
  "Biologi",
  "Historie",
  "Samfundsfag",
  "Geografi",
  "Idræt",
  "Musik",
  "Religion",
];

export default function HomeworkForm({ onSubmit, onCancel, editItem }: Props) {
  const isEditCustom = editItem ? !COMMON_SUBJECTS.includes(editItem.subject) : false;
  const [subject, setSubject] = useState(editItem && !isEditCustom ? editItem.subject : "");
  const [customSubject, setCustomSubject] = useState(isEditCustom ? editItem!.subject : "");
  const [description, setDescription] = useState(editItem?.description ?? "");
  const [deadline, setDeadline] = useState(editItem?.deadline ?? "");
  const [useCustom, setUseCustom] = useState(isEditCustom);

  const finalSubject = useCustom ? customSubject.trim() : subject;
  const isValid = finalSubject && description.trim() && deadline;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    onSubmit({
      subject: finalSubject,
      description: description.trim(),
      deadline,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-[var(--color-bg-card)] rounded-2xl p-6 border border-white/10 
          shadow-2xl shadow-[var(--color-accent-glow)]"
      >
        <h2 className="text-xl font-bold mb-5">
          {editItem ? "Rediger opgave" : "Ny opgave"}
        </h2>

        {/* Subject */}
        <div className="mb-4">
          <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
            Fag
          </label>
          {!useCustom ? (
            <div className="flex flex-wrap gap-2">
              {COMMON_SUBJECTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSubject(s)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all touch-manipulation
                    ${
                      subject === s
                        ? "bg-[var(--color-accent)] text-white"
                        : "bg-[var(--color-bg-input)] text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-hover)]"
                    }`}
                >
                  {s}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setUseCustom(true)}
                className="px-3 py-1.5 rounded-full text-sm bg-[var(--color-bg-input)] 
                  text-[var(--color-text-muted)] hover:bg-[var(--color-bg-hover)] transition-all touch-manipulation"
              >
                + Andet
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={customSubject}
                onChange={(e) => setCustomSubject(e.target.value)}
                placeholder="Skriv fagnavn..."
                autoFocus
                className="flex-1 bg-[var(--color-bg-input)] rounded-xl px-4 py-3 text-sm 
                  border border-white/5 focus:border-[var(--color-accent)] focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => {
                  setUseCustom(false);
                  setCustomSubject("");
                }}
                className="px-3 py-2 rounded-xl bg-[var(--color-bg-input)] text-[var(--color-text-muted)] 
                  hover:bg-[var(--color-bg-hover)] text-sm touch-manipulation"
              >
                Tilbage
              </button>
            </div>
          )}
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
            Beskrivelse
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Hvad skal du lave?"
            rows={3}
            className="w-full bg-[var(--color-bg-input)] rounded-xl px-4 py-3 text-sm 
              border border-white/5 focus:border-[var(--color-accent)] focus:outline-none 
              transition-colors resize-none"
          />
        </div>

        {/* Deadline */}
        <div className="mb-6">
          <label className="block text-sm text-[var(--color-text-secondary)] mb-2">
            Deadline
          </label>
          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            className="w-full bg-[var(--color-bg-input)] rounded-xl px-4 py-3 text-sm 
              border border-white/5 focus:border-[var(--color-accent)] focus:outline-none 
              transition-colors [color-scheme:dark]"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-3 rounded-xl bg-[var(--color-bg-input)] text-[var(--color-text-secondary)] 
              hover:bg-[var(--color-bg-hover)] transition-colors font-medium touch-manipulation"
          >
            Annuller
          </button>
          <button
            type="submit"
            disabled={!isValid}
            className="flex-1 py-3 rounded-xl bg-[var(--color-accent)] text-white font-medium 
              hover:brightness-110 transition-all disabled:opacity-40 disabled:cursor-not-allowed touch-manipulation"
          >
            {editItem ? "Gem" : "Tilføj"}
          </button>
        </div>
      </form>
    </div>
  );
}
