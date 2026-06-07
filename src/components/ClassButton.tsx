import React from "react";
import { ClassConfig, LessonEntry } from "@/types/lesson";
import { motion } from "framer-motion";
import { formatLocalDate } from "@/lib/dateUtils";

interface ClassButtonProps {
  config: ClassConfig;
  lastLesson?: LessonEntry;
  onClick: () => void;
  animationDelay: number;
}

export function ClassButton({
  config,
  lastLesson,
  onClick,
  animationDelay,
}: ClassButtonProps) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.88, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{
        delay: animationDelay,
        type: "spring",
        stiffness: 400,
        damping: 25,
      }}
      whileTap={{ scale: 0.96, x: 3, y: 3 }}
      onClick={onClick}
      className="relative flex flex-col justify-between w-full h-40 border-2 border-[#1C1A17] rounded-none p-5 overflow-hidden group cursor-pointer"
      style={{
        backgroundColor: config.color,
        color: config.textColor,
        boxShadow: `4px 4px 0px 0px rgba(0,0,0,0.9)`,
        transition: "box-shadow 0.08s ease-out",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = `6px 6px 0px 0px rgba(0,0,0,0.9)`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = `4px 4px 0px 0px rgba(0,0,0,0.9)`;
      }}
    >
      {/* Class name */}
      <div
        className="font-bricolage font-black leading-none select-none"
        style={{
          fontSize: "clamp(3rem, 5vw, 4.5rem)",
          fontFamily: "'Bricolage Grotesque', sans-serif",
          fontWeight: 900,
        }}
      >
        {config.name}
      </div>

      {/* Last lesson preview */}
      <div className="text-left">
        {lastLesson ? (
          <>
            <div
              className="text-xs font-semibold uppercase tracking-widest mb-1"
              style={{ fontFamily: "'Outfit', sans-serif", color: config.textColor, opacity: 0.75 }}
            >
              Last: Day {lastLesson.day} ·{" "}
              {formatLocalDate(lastLesson.date, {
                day: "numeric",
                month: "short",
              })}
            </div>
            <div
              className="text-sm font-semibold truncate max-w-[90%]"
              style={{ fontFamily: "'Outfit', sans-serif", color: config.textColor }}
            >
              {lastLesson.lastTaught}
            </div>
          </>
        ) : (
          <div
            className="text-xs font-semibold uppercase tracking-widest"
            style={{ fontFamily: "'Outfit', sans-serif", color: config.textColor, opacity: 0.6 }}
          >
            No entries yet
          </div>
        )}
      </div>

      {/* Hover overlay */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-100"
        style={{ backgroundColor: "#000" }}
      />
    </motion.button>
  );
}
