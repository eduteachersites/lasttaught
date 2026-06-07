import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { ClassConfig, LessonEntry } from "@/types/lesson";
import { Navbar } from "@/components/Navbar";
import {
  loadLessons,
  saveLessons,
  addLesson,
  deleteLesson,
  loadClassConfigs,
  addClass,
  removeClass,
  editClass,
} from "@/lib/lessonStore";
import { ClassGrid } from "@/components/ClassGrid";
import { FilterBar } from "@/components/FilterBar";
import { LessonCard } from "@/components/LessonCard";
import { LessonEntryPanel } from "@/components/LessonEntryPanel";
import { CancellationEntryPanel } from "@/components/CancellationEntryPanel";
import { Footer } from "@/components/Footer";
import { Plus } from "lucide-react";

export default function Home() {
  const [lessons, setLessons] = useState<LessonEntry[]>([]);
  const [classes, setClasses] = useState<ClassConfig[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [cancellationPanelOpen, setCancellationPanelOpen] = useState(false);
  const [selectedClass, setSelectedClass] = useState<ClassConfig | null>(null);
  const [editingLesson, setEditingLesson] = useState<LessonEntry | null>(null);
  const [filterClassId, setFilterClassId] = useState<string | null>(null);

  const location = useLocation();
  const navigate = useNavigate();

  // Handle action query params from navbar on other pages
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const action = params.get("action");
    if (action === "new-entry") {
      setSelectedClass(null);
      setEditingLesson(null);
      setPanelOpen(true);
      navigate("/app", { replace: true });
    } else if (action === "cancellation") {
      setSelectedClass(null);
      setCancellationPanelOpen(true);
      navigate("/app", { replace: true });
    }
  }, [location.search]);
  useEffect(() => {
    setLessons(loadLessons());
    setClasses(loadClassConfigs());
  }, []);

  function handleClassClick(config: ClassConfig) {
    setFilterClassId(config.id);
  }

  function handleNewEntry() {
    setSelectedClass(null);
    setEditingLesson(null);
    setPanelOpen(true);
  }

  function handleEditLesson(entry: LessonEntry) {
    setEditingLesson(entry);
    setSelectedClass(null);
    setPanelOpen(true);
  }

  function handleSave(entry: Omit<LessonEntry, "id" | "createdAt">) {
    setLessons((prev) => addLesson(prev, entry));
  }

  function handleUpdate(id: string, entry: Omit<LessonEntry, "id" | "createdAt">) {
    setLessons((prev) => {
      const updated = prev.map((l) =>
        l.id === id ? { ...l, ...entry } : l
      );
      saveLessons(updated);
      return updated;
    });
  }

  function handleDelete(id: string) {
    setLessons((prev) => deleteLesson(prev, id));
  }

  function handleFilterSelect(classId: string | null) {
    setFilterClassId(classId);
  }

  function handleAddClass(name: string) {
    setClasses((prev) => addClass(prev, name));
  }

  function handleDeleteClass(id: string) {
    setClasses((prev) => removeClass(prev, id));
  }

  function handleEditClass(id: string, newName: string) {
    setClasses((prev) => editClass(prev, id, newName));
  }

  const filteredLessons = filterClassId
    ? lessons.filter((l) => l.classId === filterClassId)
    : lessons;

  const sortedLessons = [...filteredLessons].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  const activeFilterClass = filterClassId
    ? classes.find((c) => c.id === filterClassId)
    : null;

  return (
    <div
      className="min-h-screen noise-bg"
      style={{ backgroundColor: "#1C1A17", fontFamily: "'Outfit', sans-serif" }}
    >
      {/* Grain overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
          opacity: 0.035,
        }}
      />

      {/* Shared Navbar */}
      <Navbar
        onCancellation={() => { setSelectedClass(null); setCancellationPanelOpen(true); }}
        onNewEntry={handleNewEntry}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-5 pt-8 pb-20">
        {/* Sticky Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.25 }}
          className="sticky top-4 z-20 mb-8"
        >
          <div
            className="px-4 py-3 border-2 border-[#333028]"
            style={{ backgroundColor: "rgba(28,26,23,0.92)", backdropFilter: "blur(8px)" }}
          >
            <FilterBar
              classes={classes}
              selectedClassId={filterClassId}
              onSelect={handleFilterSelect}
            />
          </div>
        </motion.div>

        {/* Class Grid — only show when no filter active */}
        <AnimatePresence mode="wait">
          {!filterClassId ? (
            <motion.section
              key="grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="mb-10"
            >
              <h2
                className="text-[#888] text-xs font-black uppercase tracking-widest mb-4"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                Classes
              </h2>
              <ClassGrid
                classes={classes}
                lessons={lessons}
                onClassClick={handleClassClick}
                onAddClass={handleAddClass}
                onDeleteClass={handleDeleteClass}
                onEditClass={handleEditClass}
              />
            </motion.section>
          ) : (
            <motion.section
              key="filter-header"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mb-8"
            >
              <div className="flex items-center gap-4">
                <div
                  className="px-5 py-3 border-2 border-[#1C1A17]"
                  style={{
                    backgroundColor: activeFilterClass?.color,
                    boxShadow: "4px 4px 0px 0px rgba(0,0,0,0.9)",
                  }}
                >
                  <span
                    className="font-black text-4xl leading-none"
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      color: activeFilterClass?.textColor,
                    }}
                  >
                    {activeFilterClass?.name}
                  </span>
                </div>
                <div>
                  <p
                    className="text-[#F5F0E8] font-black text-xl"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    Lesson History
                  </p>
                  <p
                    className="text-[#888] text-sm"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    {sortedLessons.length} entr{sortedLessons.length === 1 ? "y" : "ies"} · most recent first
                  </p>
                </div>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (activeFilterClass) {
                      setSelectedClass(activeFilterClass);
                      setEditingLesson(null);
                      setPanelOpen(true);
                    }
                  }}
                  className="ml-auto flex items-center gap-2 px-4 py-2.5 border-2 border-[#F5F0E8] text-[#1C1A17] font-black uppercase text-sm tracking-wide"
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    backgroundColor: "#F5F0E8",
                    boxShadow: "2px 2px 0px 0px rgba(255,255,255,0.3)",
                  }}
                >
                  <Plus size={14} />
                  Add Entry
                </motion.button>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Lesson History */}
        <section>
          {!filterClassId && (
            <h2
              className="text-[#888] text-xs font-black uppercase tracking-widest mb-4"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Recent Entries
            </h2>
          )}

          {sortedLessons.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 border-2 border-dashed border-[#333028]"
            >
              <p
                className="text-[#555] font-black text-lg mb-2"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                No entries yet
              </p>
              <p
                className="text-[#444] text-sm"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Tap a class button above to log your first lesson
              </p>
            </motion.div>
          ) : (
            <div className="space-y-3">
              <AnimatePresence initial={false}>
                {sortedLessons.map((entry) => {
                  const classConfig = classes.find((c) => c.id === entry.classId);
                  return (
                    <LessonCard
                      key={entry.id}
                      entry={entry}
                      classConfig={classConfig}
                      onDelete={handleDelete}
                      onEdit={handleEditLesson}
                    />
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </section>
      </div>

      {/* Slide-in Entry Panel */}
      <LessonEntryPanel
        isOpen={panelOpen}
        initialClass={selectedClass ?? undefined}
        editEntry={editingLesson}
        classes={classes}
        onClose={() => { setPanelOpen(false); setEditingLesson(null); }}
        onSave={handleSave}
        onUpdate={handleUpdate}
      />

      {/* Cancellation Entry Panel */}
      <CancellationEntryPanel
        isOpen={cancellationPanelOpen}
        initialClass={selectedClass ?? undefined}
        classes={classes}
        onClose={() => { setCancellationPanelOpen(false); setSelectedClass(null); }}
        onSave={handleSave}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}
