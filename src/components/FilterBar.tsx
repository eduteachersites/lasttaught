import React from "react";
import { ClassConfig } from "@/types/lesson";
import { X } from "lucide-react";
import { motion } from "framer-motion";

interface FilterBarProps {
  classes: ClassConfig[];
  selectedClassId: string | null;
  onSelect: (classId: string | null) => void;
}

export function FilterBar({ classes, selectedClassId, onSelect }: FilterBarProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {/* All Classes pill */}
      <button
        onClick={() => onSelect(null)}
        className="flex items-center gap-1.5 px-4 py-2 border-2 border-[#F5F0E8] font-black text-sm transition-all uppercase tracking-wide"
        style={{
          fontFamily: "'Bricolage Grotesque', sans-serif",
          backgroundColor: !selectedClassId ? "#F5F0E8" : "transparent",
          color: !selectedClassId ? "#1C1A17" : "#F5F0E8",
          boxShadow: !selectedClassId ? "2px 2px 0px 0px rgba(255,255,255,0.3)" : "none",
        }}
      >
        All Classes
        {selectedClassId && <X size={12} />}
      </button>

      {/* Class pills */}
      {classes.map((config) => {
        const isActive = selectedClassId === config.id;
        return (
          <motion.button
            key={config.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSelect(isActive ? null : config.id)}
            className="px-4 py-2 border-2 border-current font-black text-sm transition-all uppercase tracking-wide"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              backgroundColor: isActive ? config.color : "transparent",
              color: isActive ? config.textColor : config.color,
              borderColor: config.color,
              boxShadow: isActive ? "2px 2px 0px 0px rgba(0,0,0,0.5)" : "none",
            }}
          >
            {config.name}
          </motion.button>
        );
      })}
    </div>
  );
}
