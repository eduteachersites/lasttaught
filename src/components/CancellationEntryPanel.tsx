import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, XCircle } from "lucide-react";
import { LessonEntry, ClassConfig } from "@/types/lesson";
import { localToday } from "@/lib/dateUtils";

interface CancellationEntryPanelProps {
  isOpen: boolean;
  initialClass?: ClassConfig;
  classes: ClassConfig[];
  onClose: () => void;
  onSave: (entry: Omit<LessonEntry, "id" | "createdAt">) => void;
}

export function CancellationEntryPanel({
  isOpen,
  initialClass,
  classes,
  onClose,
  onSave,
}: CancellationEntryPanelProps) {
  const today = localToday();

  const [selectedClassId, setSelectedClassId] = useState(
    initialClass?.id ?? ""
  );
  const [day, setDay] = useState<number>(1);
  const [date, setDate] = useState(today);
  const [cancellationReason, setCancellationReason] = useState("");

  useEffect(() => {
    if (isOpen) {
      setSelectedClassId(initialClass?.id ?? "");
      setDay(1);
      setDate(today);
      setCancellationReason("");
    }
  }, [isOpen, initialClass]);

  const selectedConfig =
    classes.find((c) => c.id === selectedClassId) ?? null;

  function handleSave() {
    if (!selectedClassId || !cancellationReason.trim()) return;
    const config = classes.find((c) => c.id === selectedClassId)!;
    const entryData: Omit<LessonEntry, "id" | "createdAt"> = {
      entryType: "cancellation",
      classId: selectedClassId,
      className: config.name,
      day,
      date,
      lastTaught: "— CLASS CANCELLED —",
      notes: "",
      cancellationReason: cancellationReason.trim(),
      cancellationDate: date,
    };
    onSave(entryData);
    onClose();
  }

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
            className="fixed inset-0 bg-black/70 z-40"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed right-0 top-0 h-full w-full max-w-[520px] z-50 flex flex-col overflow-hidden"
            style={{
              backgroundColor: "#1a0000",
              borderLeft: "4px solid #CC0000",
              boxShadow: "-8px 0 0 0 #CC0000",
            }}
          >
            {/* Dramatic header */}
            <div
              className="flex items-center justify-between px-6 py-5 border-b-4"
              style={{ backgroundColor: "#CC0000", borderColor: "#8B0000" }}
            >
              <div className="flex items-center gap-3">
                <div
                  className="flex items-center justify-center w-12 h-12 border-4 border-white"
                  style={{ backgroundColor: "#8B0000" }}
                >
                  <XCircle size={28} color="white" strokeWidth={3} />
                </div>
                <div>
                  <h2
                    className="font-black text-2xl leading-none text-white"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    CLASS CANCELLED
                  </h2>
                  <p
                    className="text-red-200 text-xs font-bold uppercase tracking-widest mt-0.5"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Log a cancellation event
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 border-2 border-white text-white hover:bg-white/20 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Red warning stripe */}
            <div
              className="px-6 py-3 flex items-center gap-3"
              style={{
                background: "repeating-linear-gradient(45deg, #8B0000, #8B0000 10px, #700000 10px, #700000 20px)",
              }}
            >
              <XCircle size={16} color="#ffaaaa" />
              <span
                className="text-red-200 text-xs font-black uppercase tracking-widest"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                This class did not happen
              </span>
            </div>

            {/* Form content */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
              {/* Class selector */}
              <div>
                <label
                  className="block text-xs font-black uppercase tracking-widest mb-2"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: "#ff6666" }}
                >
                  Which class was cancelled?
                </label>
                <div className="relative">
                  <select
                    value={selectedClassId}
                    onChange={(e) => setSelectedClassId(e.target.value)}
                    className="w-full appearance-none px-4 py-3 pr-10 font-black text-lg focus:outline-none focus:ring-2 focus:ring-red-500"
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      backgroundColor: "#2a0000",
                      border: "2px solid #CC0000",
                      color: "#F5F0E8",
                    }}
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
                    className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ color: "#ff6666" }}
                  />
                </div>
              </div>

              {/* Day and Date row */}
              <div className="grid grid-cols-2 gap-4">
                {/* Day picker */}
                <div>
                  <label
                    className="block text-xs font-black uppercase tracking-widest mb-2"
                    style={{ fontFamily: "'JetBrains Mono', monospace", color: "#ff6666" }}
                  >
                    Day (1–6)
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5, 6].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDay(d)}
                        className="flex-1 py-3 font-black text-sm transition-all"
                        style={{
                          fontFamily: "'JetBrains Mono', monospace",
                          border: "2px solid #CC0000",
                          backgroundColor: day === d ? "#CC0000" : "#2a0000",
                          color: day === d ? "white" : "#ff6666",
                          boxShadow: day === d ? "2px 2px 0px 0px #8B0000" : "none",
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
                    className="block text-xs font-black uppercase tracking-widest mb-2"
                    style={{ fontFamily: "'JetBrains Mono', monospace", color: "#ff6666" }}
                  >
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 font-medium focus:outline-none focus:ring-2 focus:ring-red-500"
                    style={{
                      fontFamily: "'Outfit', sans-serif",
                      backgroundColor: "#2a0000",
                      border: "2px solid #CC0000",
                      color: "#F5F0E8",
                    }}
                  />
                </div>
              </div>

              {/* Cancellation Reason */}
              <div>
                <label
                  className="block text-xs font-black uppercase tracking-widest mb-2"
                  style={{ fontFamily: "'JetBrains Mono', monospace", color: "#ff6666" }}
                >
                  Reason for cancellation *
                </label>
                <input
                  type="text"
                  value={cancellationReason}
                  onChange={(e) => setCancellationReason(e.target.value)}
                  placeholder="e.g. Science fair, fire drill, assembly, sick day…"
                  className="w-full px-4 py-3 font-medium placeholder:text-red-900 focus:outline-none focus:ring-2 focus:ring-red-500"
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    backgroundColor: "#2a0000",
                    border: "2px solid #CC0000",
                    color: "#F5F0E8",
                  }}
                />
              </div>

              {/* Preview of how this will appear */}
              {selectedConfig && cancellationReason.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-2 border-dashed border-red-800 p-4"
                  style={{ backgroundColor: "#1f0000" }}
                >
                  <p
                    className="text-xs font-black uppercase tracking-widest text-red-600 mb-2"
                    style={{ fontFamily: "'JetBrains Mono', monospace" }}
                  >
                    Preview
                  </p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <div
                      className="px-2 py-0.5 text-xs font-black"
                      style={{
                        backgroundColor: selectedConfig.color,
                        color: selectedConfig.textColor,
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                      }}
                    >
                      {selectedConfig.name}
                    </div>
                    <span className="text-red-300 font-black text-sm" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                      DAY {day}
                    </span>
                    <div
                      className="px-2 py-0.5 text-xs font-bold flex items-center gap-1"
                      style={{ backgroundColor: "#CC0000", color: "white" }}
                    >
                      <X size={10} />
                      CANCELLED
                    </div>
                  </div>
                  <p
                    className="text-red-300 text-sm mt-2"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {cancellationReason}
                  </p>
                </motion.div>
              )}
            </div>

            {/* Footer actions */}
            <div
              className="px-6 py-5 border-t-4 flex gap-3"
              style={{ borderColor: "#CC0000" }}
            >
              <button
                onClick={onClose}
                className="flex-1 py-3 border-2 font-black uppercase tracking-wide transition-colors hover:bg-white/10"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  borderColor: "#666",
                  color: "#aaa",
                  backgroundColor: "transparent",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!selectedClassId || !cancellationReason.trim()}
                className="flex-[2] py-3 border-4 font-black uppercase tracking-wide text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  backgroundColor: "#CC0000",
                  borderColor: "#8B0000",
                  boxShadow: "4px 4px 0px 0px #8B0000",
                  fontSize: "1.05rem",
                  letterSpacing: "0.08em",
                }}
              >
                <XCircle size={18} />
                Log Cancellation
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
