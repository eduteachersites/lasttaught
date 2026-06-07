import { LessonEntry, ClassConfig, DEFAULT_CLASS_CONFIGS, getAccentForIndex } from "@/types/lesson";

const STORAGE_KEY = "last-lesson-entries";
const CLASSES_KEY = "last-lesson-classes";

// ─── Lessons ────────────────────────────────────────────────────────────────

export function loadLessons(): LessonEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as LessonEntry[];
  } catch {
    return [];
  }
}

export function saveLessons(lessons: LessonEntry[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lessons));
}

export function addLesson(
  lessons: LessonEntry[],
  entry: Omit<LessonEntry, "id" | "createdAt">
): LessonEntry[] {
  const newEntry: LessonEntry = {
    ...entry,
    entryType: entry.entryType ?? "lesson",
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  const updated = [newEntry, ...lessons];
  saveLessons(updated);
  return updated;
}

export function deleteLesson(
  lessons: LessonEntry[],
  id: string
): LessonEntry[] {
  const updated = lessons.filter((l) => l.id !== id);
  saveLessons(updated);
  return updated;
}

// ─── Classes ─────────────────────────────────────────────────────────────────

export function loadClassConfigs(): ClassConfig[] {
  try {
    const raw = localStorage.getItem(CLASSES_KEY);
    if (!raw) return DEFAULT_CLASS_CONFIGS;
    return JSON.parse(raw) as ClassConfig[];
  } catch {
    return DEFAULT_CLASS_CONFIGS;
  }
}

export function saveClassConfigs(classes: ClassConfig[]): void {
  localStorage.setItem(CLASSES_KEY, JSON.stringify(classes));
}

export function addClass(
  classes: ClassConfig[],
  name: string
): ClassConfig[] {
  const id = name.toLowerCase().replace(/\s+/g, "-");
  if (classes.find((c) => c.id === id)) return classes;
  const accent = getAccentForIndex(classes.length);
  const newClass: ClassConfig = {
    id,
    name: name.toUpperCase(),
    color: accent.color,
    textColor: accent.textColor,
    shadowColor: "rgba(0,0,0,0.9)",
    colSpan: 1,
  };
  const updated = [...classes, newClass];
  saveClassConfigs(updated);
  return updated;
}

export function removeClass(
  classes: ClassConfig[],
  id: string
): ClassConfig[] {
  const updated = classes.filter((c) => c.id !== id);
  saveClassConfigs(updated);
  return updated;
}

export function editClass(
  classes: ClassConfig[],
  id: string,
  newName: string
): ClassConfig[] {
  const updated = classes.map((c) =>
    c.id === id ? { ...c, name: newName.toUpperCase() } : c
  );
  saveClassConfigs(updated);
  return updated;
}

// ─── Export / Import ──────────────────────────────────────────────────────────

export interface AppData {
  version: 1;
  exportedAt: string;
  lessons: LessonEntry[];
  classes: ClassConfig[];
}

export function exportData(
  lessons: LessonEntry[],
  classes: ClassConfig[]
): void {
  const data: AppData = {
    version: 1,
    exportedAt: new Date().toISOString(),
    lessons,
    classes,
  };
  const blob = new Blob([JSON.stringify(data, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `last-thing-taught-${new Date().toISOString().split("T")[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function importData(file: File): Promise<AppData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string) as AppData;
        if (!data.lessons || !data.classes) {
          reject(new Error("Invalid file format"));
          return;
        }
        saveLessons(data.lessons);
        saveClassConfigs(data.classes);
        resolve(data);
      } catch {
        reject(new Error("Failed to parse file"));
      }
    };
    reader.onerror = () => reject(new Error("Failed to read file"));
    reader.readAsText(file);
  });
}

export function clearAllData(): void {
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(CLASSES_KEY);
}
