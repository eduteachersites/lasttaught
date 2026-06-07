import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LessonEntry, ClassConfig } from "@/types/lesson";
import { ChevronDown, ChevronUp, XCircle, Trash2, Pencil, X } from "lucide-react";
import { formatLocalDate } from "@/lib/dateUtils";

interface LessonCardProps {
  entry: LessonEntry;
  onDelete: (id: string) => void;
  onEdit?: (entry: LessonEntry) => void;
  classConfig?: ClassConfig;
}

export function LessonCard({ entry, onDelete, onEdit, classConfig }: LessonCardProps) {
  const [expanded, setExpanded] = useState(false);
  const accentColor = classConfig?.color ?? "#F5F0E8";
  const isCancellation = entry.entryType === "cancellation";

  const formattedDate = formatLocalDate(entry.date, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  function handleDelete() {
    if (window.confirm("Delete this entry?")) {
      onDelete(entry.id);
    }
  }

  // ─── CANCELLATION CARD ───────────────────────────────────────────────────────
  if (isCancellation) {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="overflow-hidden relative"
        style={{
          border: "3px solid #CC0000",
          backgroundColor: "#1a0000",
          boxShadow: "5px 5px 0px 0px #8B0000",
        }}
      >
        {/* Diagonal stripe top bar */}
        <div
          className="h-2 w-full"
          style={{
            background: "repeating-linear-gradient(45deg, #CC0000, #CC0000 6px, #8B0000 6px, #8B0000 12px)",
          }}
        />

        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3 flex-1">
              {/* Big X icon */}
              <div
                className="flex items-center justify-center shrink-0 w-14 h-14 border-3"
                style={{
                  backgroundColor: "#CC0000",
                  border: "3px solid #8B0000",
                  boxShadow: "3px 3px 0px 0px #5a0000",
                }}
              >
                <X size={28} color="white" strokeWidth={3} />
              </div>

              <div className="flex-1">
                {/* CANCELLED headline */}
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span
                    className="font-black text-lg leading-none"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif", color: "#FF3333" }}
                  >
                    CANCELLED
                  </span>
                  <div
                    className="px-2 py-0.5 text-xs font-black"
                    style={{
                      backgroundColor: accentColor,
                      color: classConfig?.textColor ?? "#1C1A17",
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                    }}
                  >
                    {entry.className}
                  </div>
                  <span
                    className="text-xs font-black"
                    style={{ fontFamily: "'JetBrains Mono', monospace", color: "#ff6666" }}
                  >
                    DAY {entry.day}
                  </span>
                </div>

                {/* Date */}
                <p
                  className="text-xs font-medium mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif", color: "#ff9999" }}
                >
                  {formattedDate}
                </p>

                {/* Reason */}
                <div
                  className="px-3 py-2 border-l-4"
                  style={{
                    borderColor: "#CC0000",
                    backgroundColor: "#2a0000",
                  }}
                >
                  <p
                    className="text-xs font-black uppercase tracking-widest mb-0.5"
                    style={{ fontFamily: "'JetBrains Mono', monospace", color: "#ff6666" }}
                  >
                    Reason
                  </p>
                  <p
                    className="text-sm font-semibold"
                    style={{ fontFamily: "'Outfit', sans-serif", color: "#ffcccc" }}
                  >
                    {entry.cancellationReason}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-1 shrink-0">
              {onEdit && (
                <button
                  onClick={() => onEdit(entry)}
                  className="p-1.5 transition-colors hover:bg-white/10"
                  style={{ color: "#ff6666" }}
                  aria-label="Edit entry"
                >
                  <Pencil size={13} />
                </button>
              )}
              <button
                onClick={handleDelete}
                className="p-1.5 transition-colors hover:bg-white/10"
                style={{ color: "#ff6666" }}
                aria-label="Delete entry"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom diagonal stripe */}
        <div
          className="h-1.5 w-full"
          style={{
            background: "repeating-linear-gradient(45deg, #CC0000, #CC0000 6px, #8B0000 6px, #8B0000 12px)",
          }}
        />
      </motion.div>
    );
  }

  // ─── STANDARD LESSON CARD ────────────────────────────────────────────────────
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      className="border-2 border-[#1C1A17] bg-[#F5F0E8] overflow-hidden"
      style={{
        boxShadow: "3px 3px 0px 0px rgba(0,0,0,0.9)",
      }}
    >
      {/* Top accent line */}
      <div className="h-1.5 w-full" style={{ backgroundColor: accentColor }} />

      <div className="p-4">
        {/* Meta row: day badge + class tag + date + badges + actions */}
        <div className="flex items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            {/* Day badge */}
            <div
              className="flex items-center justify-center w-9 h-9 border-2 border-[#1C1A17] font-black text-sm text-[#1C1A17] shrink-0"
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                backgroundColor: accentColor,
                boxShadow: "2px 2px 0px 0px rgba(0,0,0,0.9)",
              }}
            >
              D{entry.day}
            </div>

            {/* Class tag */}
            <div
              className="px-2 py-0.5 border-2 border-[#1C1A17] text-xs font-black text-[#1C1A17]"
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                backgroundColor: accentColor,
              }}
            >
              {entry.className}
            </div>

            {/* Date */}
            <span
              className="text-sm text-[#3a3530] font-medium"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {formattedDate}
            </span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1 shrink-0">
            {onEdit && (
              <button
                onClick={() => onEdit(entry)}
                className="p-1.5 text-[#999] hover:text-[#1B6FFF] hover:bg-blue-50 transition-colors"
                aria-label="Edit entry"
                title="Edit entry"
              >
                <Pencil size={13} />
              </button>
            )}
            <button
              onClick={handleDelete}
              className="p-1.5 text-[#999] hover:text-[#cc2200] hover:bg-red-50 transition-colors"
              aria-label="Delete entry"
              title="Delete entry"
            >
              <Trash2 size={14} />
            </button>
            <button
              onClick={() => setExpanded(!expanded)}
              className="p-1.5 text-[#1C1A17] hover:bg-[#e8e3d8] transition-colors"
              aria-label={expanded ? "Collapse" : "Expand"}
            >
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>
        </div>

        {/* ★ HERO: Last Thing Taught */}
        <div
          className="border-l-4 pl-3 mb-2"
          style={{ borderColor: accentColor }}
        >
          <p
            className="text-xs font-black uppercase tracking-widest mb-1"
            style={{ fontFamily: "'JetBrains Mono', monospace", color: accentColor }}
          >
            Last Taught
          </p>
          <p
            className="text-[#1C1A17] font-black leading-tight"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "clamp(1rem, 2vw, 1.25rem)",
              fontWeight: 900,
            }}
          >
            {entry.lastTaught}
          </p>
        </div>

        {/* Expanded notes */}
        <AnimatePresence>
          {expanded && entry.notes && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div
                className="mt-3 pt-3 border-t-2 border-dashed border-[#ccc8be] text-[14px] text-[#3a3530] leading-relaxed"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                <span
                  className="text-xs font-black uppercase tracking-widest text-[#999] block mb-1"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Notes
                </span>
                {entry.notes}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
