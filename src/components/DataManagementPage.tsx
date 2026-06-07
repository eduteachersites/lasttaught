import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  Download,
  Upload,
  Trash2,
  HardDrive,
  Shield,
  AlertTriangle,
  CheckCircle,
  ArrowLeft,
  Database,
  FileJson,
  RefreshCw,
} from "lucide-react";
import { LessonEntry, ClassConfig } from "@/types/lesson";
import {
  exportData,
  importData,
  clearAllData,
  AppData,
  loadLessons,
  loadClassConfigs,
} from "@/lib/lessonStore";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function DataManagementPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<"idle" | "success" | "error">("idle");
  const [importMessage, setImportMessage] = useState("");
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [lessons, setLessons] = useState<LessonEntry[]>([]);
  const [classes, setClasses] = useState<ClassConfig[]>([]);

  useEffect(() => {
    setLessons(loadLessons());
    setClasses(loadClassConfigs());
  }, []);

  function handleExport() {
    exportData(lessons, classes);
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await importData(file);
      setImportStatus("success");
      setImportMessage(
        `Successfully imported ${data.lessons.length} lesson entr${data.lessons.length === 1 ? "y" : "ies"} and ${data.classes.length} class${data.classes.length === 1 ? "" : "es"}.`
      );
      setLessons(data.lessons);
      setClasses(data.classes);
    } catch (err: unknown) {
      setImportStatus("error");
      setImportMessage(err instanceof Error ? err.message : "Import failed — check the file format.");
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleClearConfirm() {
    clearAllData();
    setShowClearConfirm(false);
    setLessons([]);
    setClasses(loadClassConfigs());
  }

  const storageBytes = (() => {
    let total = 0;
    for (const key of ["last-lesson-entries", "last-lesson-classes"]) {
      const val = localStorage.getItem(key);
      if (val) total += val.length * 2;
    }
    return total;
  })();

  const storageKB = (storageBytes / 1024).toFixed(1);

  return (
    <div
      className="min-h-screen"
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

      <Navbar />

      <div className="relative z-10 max-w-3xl mx-auto px-5 pt-10 pb-24">
        {/* Back button + Page heading */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mb-10"
        >
          <button
            onClick={() => navigate("/app")}
            className="flex items-center gap-2 text-[#888] hover:text-[#F5F0E8] transition-colors mb-6 group"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700 }}
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="text-sm uppercase tracking-wide">Back to App</span>
          </button>

          <div className="flex items-end gap-5">
            <div
              className="p-4 border-2 border-[#F5F0E8]"
              style={{ backgroundColor: "#F5F0E8", boxShadow: "4px 4px 0px 0px rgba(0,0,0,0.9)" }}
            >
              <Database size={32} className="text-[#1C1A17]" />
            </div>
            <div>
              <h1
                className="font-black text-[#F5F0E8] leading-none mb-1"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                  fontWeight: 900,
                }}
              >
                Data Management
              </h1>
              <p className="text-[#888] text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
                Export, import, and manage your lesson data
              </p>
            </div>
          </div>
        </motion.div>

        {/* ── Warning Banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.35 }}
          className="border-4 border-[#FF6B35] bg-[#FF6B35] p-6 mb-6"
          style={{ boxShadow: "6px 6px 0px 0px #1C1A17" }}
        >
          <h2
            className="text-2xl md:text-3xl font-black text-[#1C1A17] leading-tight"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 900 }}
          >
            This is a local storage app.
            <br />
            Think of the export data button as your save button. Use it often.
          </h2>
        </motion.div>

        {/* ── Storage Information ── */}
        <Section index={0} title="Storage Information" titleColor="#888">
          <div className="border-2 border-[#1C1A17] divide-y-2 divide-[#1C1A17] mb-4">
            <InfoRow
              icon={<HardDrive size={15} />}
              label="Storage Type"
              value="Local Browser Storage"
            />
            <InfoRow
              icon={<HardDrive size={15} />}
              label="Data Used"
              value={`~${storageKB} KB`}
            />
            <InfoRow
              icon={<FileJson size={15} />}
              label="Lesson Entries"
              value={`${lessons.length} entr${lessons.length === 1 ? "y" : "ies"}`}
            />
            <InfoRow
              icon={<FileJson size={15} />}
              label="Classes Configured"
              value={`${classes.length} class${classes.length === 1 ? "" : "es"}`}
            />
            <InfoRow
              icon={<Shield size={15} />}
              label="Privacy"
              value="All data stays on this device only"
            />
          </div>

          <div className="flex items-start gap-3 px-4 py-3 border-2 border-[#e08800] bg-[#fff8e6]">
            <AlertTriangle size={15} className="text-[#e08800] shrink-0 mt-0.5" />
            <div>
              <p
                className="text-sm font-bold text-[#7a5200] mb-0.5"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Browser data is fragile
              </p>
              <p
                className="text-sm text-[#7a5200] leading-snug"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Your data will be erased if you clear browser history or use incognito mode. Export
                regularly — it's your only backup.
              </p>
            </div>
          </div>
        </Section>

        {/* ── Export ── */}
        <Section index={1} title="Export Data">
          <p className="text-[#555] mb-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Download all your lesson entries and class configurations as a JSON file. Use this
            regularly as a backup — your data only lives in this browser.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <StatCard
              label="Entries to export"
              value={lessons.length.toString()}
              sub="lesson records"
            />
            <StatCard
              label="Classes to export"
              value={classes.length.toString()}
              sub="class configurations"
            />
          </div>

          <motion.button
            whileTap={{ scale: 0.97, x: 2, y: 2 }}
            onClick={handleExport}
            className="w-full flex items-center justify-center gap-3 py-4 border-2 border-[#1C1A17] bg-[#1C1A17] text-[#F5F0E8] font-black uppercase tracking-wide transition-all hover:bg-[#2e2a25]"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "0.95rem",
              boxShadow: "4px 4px 0px 0px rgba(0,0,0,0.9)",
            }}
          >
            <Download size={18} />
            Export All Data as JSON
          </motion.button>
        </Section>

        {/* ── Import ── */}
        <Section index={2} title="Import Data">
          <p className="text-[#555] mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Restore from a previously exported JSON file.{" "}
            <span className="font-semibold text-[#cc5500]">
              This will overwrite your current data.
            </span>
          </p>
          <p className="text-[#888] text-sm mb-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Only files exported from this app will be accepted. Make sure the file ends in{" "}
            <code
              className="px-1 py-0.5 bg-[#eee] text-[#333] rounded"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              .json
            </code>
            .
          </p>

          <AnimatePresence>
            {importStatus === "success" && (
              <motion.div
                key="import-success"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 flex items-center gap-3 px-4 py-3 border-2 border-green-700 bg-green-50"
              >
                <CheckCircle size={16} className="text-green-700 shrink-0" />
                <p
                  className="text-sm text-green-800 font-medium"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {importMessage}
                </p>
              </motion.div>
            )}
            {importStatus === "error" && (
              <motion.div
                key="import-error"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mb-4 flex items-center gap-3 px-4 py-3 border-2 border-red-700 bg-red-50"
              >
                <AlertTriangle size={16} className="text-red-700 shrink-0" />
                <p
                  className="text-sm text-red-800 font-medium"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {importMessage}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <input
            ref={fileInputRef}
            type="file"
            accept=".json"
            onChange={handleImport}
            className="hidden"
          />
          <motion.button
            whileTap={{ scale: 0.97, x: 2, y: 2 }}
            onClick={() => {
              setImportStatus("idle");
              fileInputRef.current?.click();
            }}
            className="w-full flex items-center justify-center gap-3 py-4 border-2 border-[#1C1A17] bg-[#F5F0E8] text-[#1C1A17] font-black uppercase tracking-wide transition-all hover:bg-[#e8e3d8]"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "0.95rem",
              boxShadow: "4px 4px 0px 0px rgba(0,0,0,0.5)",
            }}
          >
            <Upload size={18} />
            Choose JSON File to Import
          </motion.button>
        </Section>

        {/* ── How it works ── */}
        <Section index={3} title="How Your Data Works" titleColor="#888">
          <div className="space-y-3">
            <HowItWorksRow
              icon={<HardDrive size={14} />}
              heading="Stored Locally"
              body="All lesson entries and class configurations are saved directly in your browser's localStorage. No account required, no server involved."
            />
            <HowItWorksRow
              icon={<Shield size={14} />}
              heading="Fully Private"
              body="Your data never leaves your device. It cannot be accessed by us or anyone else. What you log stays yours."
            />
            <HowItWorksRow
              icon={<RefreshCw size={14} />}
              heading="Backup Responsibility"
              body="Because data lives only in your browser, clearing site data or switching browsers will erase it. Use Export regularly to keep a safe copy."
            />
            <HowItWorksRow
              icon={<FileJson size={14} />}
              heading="Portable JSON Format"
              body="Exported files are plain JSON — human-readable and easy to inspect or migrate. You can re-import them any time."
            />
          </div>
        </Section>

        {/* ── Danger Zone ── */}
        <Section index={4} title="Danger Zone" titleColor="#cc2200">
          <p className="text-[#555] mb-5" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Permanently erase all lesson entries and reset class configurations. This action cannot be
            undone.{" "}
            <span className="font-semibold text-[#cc2200]">Export your data first if in doubt.</span>
          </p>

          <AnimatePresence mode="wait">
            {!showClearConfirm ? (
              <motion.button
                key="clear-btn"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setShowClearConfirm(true)}
                className="w-full flex items-center justify-center gap-3 py-4 border-2 border-[#cc2200] text-[#cc2200] bg-transparent font-black uppercase tracking-wide transition-all hover:bg-red-50"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "0.95rem",
                }}
              >
                <Trash2 size={18} />
                Clear All Data
              </motion.button>
            ) : (
              <motion.div
                key="clear-confirm"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="border-2 border-[#cc2200] bg-red-50 p-6"
              >
                <div className="flex items-center gap-3 mb-3">
                  <AlertTriangle size={18} className="text-[#cc2200] shrink-0" />
                  <p
                    className="text-base font-black text-[#cc2200]"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    This cannot be undone
                  </p>
                </div>
                <p
                  className="text-sm text-[#7a1a00] mb-5"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  You are about to permanently delete{" "}
                  <strong>
                    {lessons.length} lesson entr{lessons.length === 1 ? "y" : "ies"}
                  </strong>{" "}
                  and reset all class configurations. Are you absolutely sure?
                </p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setShowClearConfirm(false)}
                    className="flex-1 py-3 border-2 border-[#1C1A17] bg-transparent text-[#1C1A17] font-black uppercase text-sm hover:bg-[#e8e3d8] transition-colors"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleClearConfirm}
                    className="flex-1 py-3 border-2 border-[#cc2200] bg-[#cc2200] text-white font-black uppercase text-sm hover:bg-[#aa1a00] transition-colors"
                    style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      boxShadow: "3px 3px 0px 0px rgba(0,0,0,0.5)",
                    }}
                  >
                    Yes, Delete Everything
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Section>
      </div>

      <Footer />
    </div>
  );
}

/* ─── Sub-components ─────────────────────────────────────────────────────── */

function Section({
  children,
  title,
  titleColor = "#F5F0E8",
  index,
}: {
  children: React.ReactNode;
  title: string;
  titleColor?: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07 + 0.15, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="mb-8 p-6 border-2 border-[#2a2723] bg-[#F5F0E8]"
      style={{ boxShadow: "4px 4px 0px 0px rgba(0,0,0,0.7)" }}
    >
      <h2
        className="text-xs font-black uppercase tracking-widest mb-5"
        style={{ fontFamily: "'JetBrains Mono', monospace", color: titleColor === "#F5F0E8" ? "#1C1A17" : titleColor }}
      >
        {title}
      </h2>
      {children}
    </motion.div>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-white">
      <span className="text-[#888]">{icon}</span>
      <span
        className="text-xs font-black uppercase tracking-wide text-[#888] w-44 shrink-0"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {label}
      </span>
      <span
        className="text-sm text-[#1C1A17] font-medium"
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        {value}
      </span>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div
      className="px-5 py-4 border-2 border-[#1C1A17] bg-white"
      style={{ boxShadow: "2px 2px 0px 0px rgba(0,0,0,0.3)" }}
    >
      <p
        className="text-xs font-black uppercase tracking-widest text-[#888] mb-1"
        style={{ fontFamily: "'JetBrains Mono', monospace" }}
      >
        {label}
      </p>
      <p
        className="font-black text-4xl text-[#1C1A17] leading-none"
        style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 900 }}
      >
        {value}
      </p>
      <p className="text-xs text-[#888] mt-1" style={{ fontFamily: "'Outfit', sans-serif" }}>
        {sub}
      </p>
    </div>
  );
}

function HowItWorksRow({
  icon,
  heading,
  body,
}: {
  icon: React.ReactNode;
  heading: string;
  body: string;
}) {
  return (
    <div className="flex gap-3 px-4 py-4 border-2 border-[#ddd8cc] bg-white">
      <span className="text-[#888] mt-0.5 shrink-0">{icon}</span>
      <div>
        <p
          className="text-sm font-black text-[#1C1A17] mb-0.5"
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
        >
          {heading}
        </p>
        <p className="text-sm text-[#555] leading-snug" style={{ fontFamily: "'Outfit', sans-serif" }}>
          {body}
        </p>
      </div>
    </div>
  );
}
