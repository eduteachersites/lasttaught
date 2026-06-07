import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, X, Trash2, Pencil, Check } from "lucide-react";
import { ClassButton } from "@/components/ClassButton";
import { ClassConfig, LessonEntry } from "@/types/lesson";

interface ClassGridProps {
  classes: ClassConfig[];
  lessons: LessonEntry[];
  onClassClick: (config: ClassConfig) => void;
  onAddClass: (name: string) => void;
  onDeleteClass?: (id: string) => void;
  onEditClass?: (id: string, newName: string) => void;
}

export function ClassGrid({
  classes,
  lessons,
  onClassClick,
  onAddClass,
  onDeleteClass,
  onEditClass,
}: ClassGridProps) {
  const [adding, setAdding] = useState(false);
  const [newClassName, setNewClassName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");

  function getLastLesson(classId: string): LessonEntry | undefined {
    return lessons
      .filter((l) => l.classId === classId)
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )[0];
  }

  function handleAddSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = newClassName.trim();
    if (!trimmed) return;
    onAddClass(trimmed);
    setNewClassName("");
    setAdding(false);
  }

  function startEdit(config: ClassConfig) {
    setEditingId(config.id);
    setEditingName(config.name);
  }

  function submitEdit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = editingName.trim();
    if (!trimmed || !editingId) return;
    onEditClass?.(editingId, trimmed);
    setEditingId(null);
    setEditingName("");
  }

  function cancelEdit() {
    setEditingId(null);
    setEditingName("");
  }

  return (
    <div className="grid grid-cols-4 gap-3">
      {classes.map((config, index) => (
        <div key={config.id} className="col-span-1 relative group/cell">
          {editingId === config.id ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full h-40 border-2 border-[#F5F0E8] bg-[#2a2723] p-3 flex flex-col gap-2"
            >
              <form onSubmit={submitEdit} className="flex flex-col gap-2 h-full">
                <input
                  autoFocus
                  type="text"
                  value={editingName}
                  onChange={(e) => setEditingName(e.target.value)}
                  maxLength={6}
                  className="w-full border-2 border-[#F5F0E8] bg-[#1C1A17] text-[#F5F0E8] px-2 py-1.5 font-black text-sm uppercase focus:outline-none placeholder:text-[#555]"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                />
                <p className="text-[#888] text-xs" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  Rename class
                </p>
                <div className="flex gap-1.5 mt-auto">
                  <button
                    type="submit"
                    className="flex-1 py-1.5 border-2 border-[#F5F0E8] bg-[#F5F0E8] text-[#1C1A17] font-black text-xs uppercase flex items-center justify-center gap-1"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    <Check size={12} /> Save
                  </button>
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="px-2 py-1.5 border-2 border-[#555] text-[#888] hover:text-[#F5F0E8] transition-colors"
                  >
                    <X size={12} />
                  </button>
                </div>
              </form>
            </motion.div>
          ) : (
            <>
              <ClassButton
                config={config}
                lastLesson={getLastLesson(config.id)}
                onClick={() => onClassClick(config)}
                animationDelay={index * 0.06}
              />
              {/* Edit + Delete controls */}
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover/cell:opacity-100 transition-opacity duration-150 z-10">
                {onEditClass && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      startEdit(config);
                    }}
                    className="p-1.5 border-2 border-[#1C1A17] bg-black/80 text-white hover:bg-[#F5F0E8] hover:text-[#1C1A17] transition-colors"
                    title="Edit class name"
                  >
                    <Pencil size={11} />
                  </button>
                )}
                {onDeleteClass && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (
                        window.confirm(
                          `Delete class "${config.name}"? This won't delete existing lesson entries.`
                        )
                      ) {
                        onDeleteClass(config.id);
                      }
                    }}
                    className="p-1.5 border-2 border-[#1C1A17] bg-black/80 text-white hover:bg-[#FF4F3B] hover:border-[#FF4F3B] transition-colors"
                    title="Delete class"
                  >
                    <Trash2 size={11} />
                  </button>
                )}
              </div>
            </>
          )}
        </div>
      ))}

      {/* Add Class cell */}
      <div className="col-span-1">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: classes.length * 0.06 }}
          className="h-full min-h-[100px]"
        >
          {!adding ? (
            <motion.button
              whileTap={{ scale: 0.96, x: 2, y: 2 }}
              onClick={() => setAdding(true)}
              className="w-full h-full min-h-[100px] flex flex-col items-center justify-center gap-2 border-2 border-dashed border-[#444] text-[#666] hover:border-[#F5F0E8] hover:text-[#F5F0E8] transition-colors"
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            >
              <Plus size={22} />
              <span className="text-xs font-black uppercase tracking-widest">Add Class</span>
            </motion.button>
          ) : (
            <motion.form
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onSubmit={handleAddSubmit}
              className="w-full h-full min-h-[100px] flex flex-col gap-2 border-2 border-[#F5F0E8] bg-[#2a2723] p-3"
            >
              <input
                autoFocus
                type="text"
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                placeholder="e.g. 6A"
                maxLength={6}
                className="w-full border-2 border-[#F5F0E8] bg-[#1C1A17] text-[#F5F0E8] px-2 py-1.5 font-black text-sm uppercase focus:outline-none placeholder:text-[#555]"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              />
              <div className="flex gap-1.5">
                <button
                  type="submit"
                  className="flex-1 py-1.5 border-2 border-[#F5F0E8] bg-[#F5F0E8] text-[#1C1A17] font-black text-xs uppercase"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => { setAdding(false); setNewClassName(""); }}
                  className="px-2 py-1.5 border-2 border-[#555] text-[#888] hover:text-[#F5F0E8] transition-colors"
                >
                  <X size={12} />
                </button>
              </div>
            </motion.form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
