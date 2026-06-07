import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown } from "lucide-react";
import { LessonEntry, ClassConfig } from "@/types/lesson";
import { localToday } from "@/lib/dateUtils";

interface LessonEntryPanelProps {
  isOpen: boolean;
  initialClass?: ClassConfig;
  editEntry?: LessonEntry | null;
  classes: ClassConfig[];
  onClose: () => void;
  onSave: (entry: Omit<LessonEntry, "id" | "createdAt">) => void;
  onUpdate?: (id: string, entry: Omit<LessonEntry, "id" | "createdAt">) => void;
}

const MAX_WORDS = 200;

function countWords(text: string): number {
  return text.trim() === "" ? 0 : text.trim().split(/\s+/).length;
}

export function LessonEntryPanel({
  isOpen,
  initialClass,
  editEntry,
  classes,
  onClose,
  onSave,
  onUpdate,
}: LessonEntryPanelProps) {
  const today = localToday();
  const isEditing = !!editEntry;

  const [selectedClassId, setSelectedClassId] = useState(
    initialClass?.id ?? ""
  );
  const [day, setDay] = useState<number>(1);
  const [date, setDate] = useState(today);
  const [lastTaught, setLastTaught] = useState("");
  const [notes, setNotes] = useState("");

  const wordCount = countWords(notes);
  const wordsRemaining = MAX_WORDS - wordCount;

  useEffect(() => {
    if (isOpen) {
      if (editEntry) {
        setSelectedClassId(editEntry.classId);
        setDay(editEntry.day);
        setDate(editEntry.date);
        setLastTaught(editEntry.lastTaught);
        setNotes(editEntry.notes ?? "");
      } else {
        setSelectedClassId(initialClass?.id ?? "");
        setDay(1);
        setDate(today);
        setLastTaught("");
        setNotes("");
      }
    }
  }, [isOpen, initialClass, editEntry]);

  const selectedConfig =
    classes.find((c) => c.id === selectedClassId) ?? null;

  function handleNotesChange(val: string) {
    const words = countWords(val);
    if (words <= MAX_WORDS) {
      setNotes(val);
    } else {
      const trimmed = val.trim().split(/\s+/).slice(0, MAX_WORDS).join(" ");
      setNotes(trimmed);
    }
  }

  function handleSave() {
    if (!selectedClassId || !lastTaught.trim()) return;
    const config = classes.find((c) => c.id === selectedClassId)!;
    const entryData: Omit<LessonEntry, "id" | "createdAt"> = {
      entryType: "lesson",
      classId: selectedClassId,
      className: config.name,
      day,
      date,
      lastTaught: lastTaught.trim(),
      notes: notes.trim(),
    };
    if (isEditing && editEntry && onUpdate) {
      onUpdate(editEntry.id, entryData);
    } else {
      onSave(entryData);
    }
    onClose();
  }

  const counterColor =
    wordsRemaining <= 10
      ? "#CC2200"
      : wordsRemaining <= 40
        ? "#E08800"
        : "#666";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 h-full w-full max-w-[520px] z-50 bg-[#F5F0E8] border-l-2 border-[#1C1A17] flex flex-col overflow-hidden"
            style={{ boxShadow: "-6px 0 0 0 rgba(0,0,0,0.2)" }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-5 border-b-2 border-[#1C1A17]"
              style={{
                backgroundColor: selectedConfig?.color ?? "#F5F0E8",
              }}
            >
              <h2
                className="font-black text-2xl leading-none"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  color: selectedConfig?.textColor ?? "#1C1A17",
                }}
              >
                {isEditing ? "Edit Entry" : "New Entry"}
                {!isEditing && selectedConfig && (
                  <span className="ml-3 opacity-70">— {selectedConfig.name}</span>
                )}
              </h2>
              <button
                onClick={onClose}
                className="p-2 rounded-none border-2 border-current hover:bg-black/10 transition-colors"
                style={{ color: selectedConfig?.textColor ?? "#1C1A17" }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Form content */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {/* Class selector */}
              <div>
                <label
                  className="block text-xs font-black uppercase tracking-widest text-[#888] mb-2"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Class
                </label>
                <div className="relative">
                  <select
                    value={selectedClassId}
                    onChange={(e) => setSelectedClassId(e.target.value)}
                    className="w-full appearance-none border-2 border-[#1C1A17] bg-white px-4 py-3 pr-10 font-black text-lg text-[#1C1A17] focus:outline-none focus:ring-2 focus:ring-[#1C1A17]"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    <option value="">Select a class…</option>
                    {classes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={18}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1C1A17] pointer-events-none"
                  />
                </div>
              </div>

              {/* Day and Date row */}
              <div className="grid grid-cols-2 gap-4">
                {/* Day picker */}
                <div>
                  <label
                    className="block text-xs font-black uppercase tracking-widest text-[#888] mb-2"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Day (1–6)
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5, 6].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDay(d)}
                        className="flex-1 py-3 border-2 border-[#1C1A17] font-black text-sm transition-all"
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          backgroundColor:
                            day === d
                              ? selectedConfig?.color ?? "#1C1A17"
                              : "white",
                          color:
                            day === d
                              ? selectedConfig?.textColor ?? "#F5F0E8"
                              : "#1C1A17",
                          boxShadow:
                            day === d
                              ? "2px 2px 0px 0px rgba(0,0,0,0.9)"
                              : "none",
                        }}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date picker */}
                <div>
                  <label
                    className="block text-xs font-black uppercase tracking-widest text-[#888] mb-2"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Date
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full border-2 border-[#1C1A17] bg-white px-4 py-3 font-medium text-[#1C1A17] focus:outline-none focus:ring-2 focus:ring-[#1C1A17]"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    />
                  </div>
                </div>
              </div>

              {/* Last Thing Taught */}
              <div>
                <label
                  className="block text-xs font-black uppercase tracking-widest text-[#888] mb-2"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Last Thing Taught *
                </label>
                <textarea
                  value={lastTaught}
                  onChange={(e) => setLastTaught(e.target.value)}
                  placeholder="e.g. Introduction to fractions — equivalent fractions and simplification"
                  rows={3}
                  className="w-full border-2 border-[#1C1A17] bg-white px-4 py-3 font-medium text-[#1C1A17] placeholder:text-[#aaa] focus:outline-none focus:ring-2 focus:ring-[#1C1A17] resize-none"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                />
              </div>

              {/* Notes */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label
                    className="block text-xs font-black uppercase tracking-widest text-[#888]"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Notes
                  </label>
                  <span
                    className="text-xs font-bold"
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      color: counterColor,
                    }}
                  >
                    {wordCount} / {MAX_WORDS} words
                  </span>
                </div>
                <textarea
                  value={notes}
                  onChange={(e) => handleNotesChange(e.target.value)}
                  placeholder="Additional notes about the lesson…"
                  rows={4}
                  className="w-full border-2 border-[#1C1A17] bg-white px-4 py-3 font-medium text-[#1C1A17] placeholder:text-[#aaa] focus:outline-none focus:ring-2 focus:ring-[#1C1A17] resize-none"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                />
                {/* Word count bar */}
                <div className="mt-1.5 h-1 bg-[#e0dbd0] w-full">
                  <div
                    className="h-full transition-all duration-150"
                    style={{
                      width: `${(wordCount / MAX_WORDS) * 100}%`,
                      backgroundColor: counterColor,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Footer actions */}
            <div className="px-6 py-5 border-t-2 border-[#1C1A17] flex gap-3">
              <button
                onClick={onClose}
                className="flex-1 py-3 border-2 border-[#1C1A17] bg-transparent text-[#1C1A17] font-black uppercase tracking-wide hover:bg-[#e8e3d8] transition-colors"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Discard
              </button>
              <button
                onClick={handleSave}
                disabled={!selectedClassId || !lastTaught.trim()}
                className="flex-[2] py-3 border-2 border-[#1C1A17] font-black uppercase tracking-wide text-[#1C1A17] transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  backgroundColor:
                    selectedConfig?.color ?? "#F5F0E8",
                  boxShadow: "3px 3px 0px 0px rgba(0,0,0,0.9)",
                }}
              >
                {isEditing ? "Update Entry" : "Save Entry"}
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
