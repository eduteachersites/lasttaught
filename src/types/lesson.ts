export type EntryType = "lesson" | "cancellation";

export interface LessonEntry {
  id: string;
  entryType: EntryType; // "lesson" | "cancellation"
  classId: string;
  className: string;
  day: number; // 1-6
  date: string; // ISO date string
  lastTaught: string;
  notes: string;
  cancellationReason?: string;
  cancellationDate?: string;
  createdAt: string;
}

export interface ClassConfig {
  id: string;
  name: string;
  color: string;
  textColor: string;
  shadowColor: string;
  colSpan?: number; // for bento layout
}

export const DEFAULT_CLASS_CONFIGS: ClassConfig[] = [
  {
    id: "4a",
    name: "4A",
    color: "#FF4F3B",
    textColor: "#1C1A17",
    shadowColor: "rgba(0,0,0,0.9)",
    colSpan: 1,
  },
  {
    id: "4b",
    name: "4B",
    color: "#FFD600",
    textColor: "#1C1A17",
    shadowColor: "rgba(0,0,0,0.9)",
    colSpan: 1,
  },
  {
    id: "4c",
    name: "4C",
    color: "#1B6FFF",
    textColor: "#F5F0E8",
    shadowColor: "rgba(0,0,0,0.9)",
    colSpan: 1,
  },
  {
    id: "4d",
    name: "4D",
    color: "#00D68F",
    textColor: "#1C1A17",
    shadowColor: "rgba(0,0,0,0.9)",
    colSpan: 1,
  },
  {
    id: "5a",
    name: "5A",
    color: "#FF7A00",
    textColor: "#1C1A17",
    shadowColor: "rgba(0,0,0,0.9)",
    colSpan: 1,
  },
  {
    id: "5b",
    name: "5B",
    color: "#9B30FF",
    textColor: "#F5F0E8",
    shadowColor: "rgba(0,0,0,0.9)",
    colSpan: 1,
  },
  {
    id: "5c",
    name: "5C",
    color: "#FF3D9A",
    textColor: "#F5F0E8",
    shadowColor: "rgba(0,0,0,0.9)",
    colSpan: 1,
  },
  {
    id: "5d",
    name: "5D",
    color: "#00C2CC",
    textColor: "#1C1A17",
    shadowColor: "rgba(0,0,0,0.9)",
    colSpan: 1,
  },
];

const ACCENT_COLORS = [
  { color: "#FF4F3B", textColor: "#1C1A17" },
  { color: "#FFD600", textColor: "#1C1A17" },
  { color: "#1B6FFF", textColor: "#F5F0E8" },
  { color: "#00D68F", textColor: "#1C1A17" },
  { color: "#FF7A00", textColor: "#1C1A17" },
  { color: "#9B30FF", textColor: "#F5F0E8" },
  { color: "#FF3D9A", textColor: "#F5F0E8" },
  { color: "#00C2CC", textColor: "#1C1A17" },
  { color: "#A3E635", textColor: "#1C1A17" },
  { color: "#F97316", textColor: "#1C1A17" },
];

export function getAccentForIndex(index: number) {
  return ACCENT_COLORS[index % ACCENT_COLORS.length];
}

// Legacy export for backwards compatibility — will be replaced by loadClassConfigs()
export const CLASS_CONFIGS = DEFAULT_CLASS_CONFIGS;
