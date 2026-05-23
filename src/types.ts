export interface Homework {
  id: string;
  subject: string;
  description: string;
  deadline: string; // ISO date string YYYY-MM-DD
  done: boolean;
  createdAt: string; // ISO datetime
}

export type FilterSubject = "alle" | string;
export type SortMode = "deadline" | "created";

export const SUBJECT_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  Matematik: { bg: "bg-blue-500/20", text: "text-blue-400", border: "border-blue-500/40" },
  Dansk: { bg: "bg-red-500/20", text: "text-red-400", border: "border-red-500/40" },
  Engelsk: { bg: "bg-green-500/20", text: "text-green-400", border: "border-green-500/40" },
  Fysik: { bg: "bg-yellow-500/20", text: "text-yellow-400", border: "border-yellow-500/40" },
  Kemi: { bg: "bg-orange-500/20", text: "text-orange-400", border: "border-orange-500/40" },
  Biologi: { bg: "bg-emerald-500/20", text: "text-emerald-400", border: "border-emerald-500/40" },
  Historie: { bg: "bg-amber-500/20", text: "text-amber-400", border: "border-amber-500/40" },
  Samfundsfag: { bg: "bg-purple-500/20", text: "text-purple-400", border: "border-purple-500/40" },
  Geografi: { bg: "bg-teal-500/20", text: "text-teal-400", border: "border-teal-500/40" },
  Idræt: { bg: "bg-pink-500/20", text: "text-pink-400", border: "border-pink-500/40" },
  Musik: { bg: "bg-violet-500/20", text: "text-violet-400", border: "border-violet-500/40" },
  Religion: { bg: "bg-cyan-500/20", text: "text-cyan-400", border: "border-cyan-500/40" },
};

const FALLBACK_COLORS = [
  { bg: "bg-indigo-500/20", text: "text-indigo-400", border: "border-indigo-500/40" },
  { bg: "bg-rose-500/20", text: "text-rose-400", border: "border-rose-500/40" },
  { bg: "bg-lime-500/20", text: "text-lime-400", border: "border-lime-500/40" },
  { bg: "bg-sky-500/20", text: "text-sky-400", border: "border-sky-500/40" },
  { bg: "bg-fuchsia-500/20", text: "text-fuchsia-400", border: "border-fuchsia-500/40" },
];

export function getSubjectColor(subject: string) {
  if (SUBJECT_COLORS[subject]) return SUBJECT_COLORS[subject];
  // Deterministic fallback based on string hash
  let hash = 0;
  for (let i = 0; i < subject.length; i++) {
    hash = subject.charCodeAt(i) + ((hash << 5) - hash);
  }
  return FALLBACK_COLORS[Math.abs(hash) % FALLBACK_COLORS.length];
}
