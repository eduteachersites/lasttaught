import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Download, Upload, Trash2, HardDrive, Shield, AlertTriangle, CheckCircle } from "lucide-react";
import { LessonEntry, ClassConfig } from "@/types/lesson";
import { exportData, importData, clearAllData, AppData } from "@/lib/lessonStore";

interface DataManagementModalProps {
  isOpen: boolean;
  onClose: () => void;
  lessons: LessonEntry[];
  classes: ClassConfig[];
  onImportSuccess: (data: AppData) => void;
  onClearSuccess: () => void;
}

export function DataManagementModal({
  isOpen,
  onClose,
  lessons,
  classes,
  onImportSuccess,
  onClearSuccess,
}: DataManagementModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importStatus, setImportStatus] = useState<"idle" | "success" | "error">("idle");
  const [importMessage, setImportMessage] = useState("");
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  function handleExport() {
    exportData(lessons, classes);
  }

  async function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await importData(file);
      setImportStatus("success");
      setImportMessage(`Imported ${data.lessons.length} entries and ${data.classes.length} classes.`);
      onImportSuccess(data);
    } catch (err: unknown) {
      setImportStatus("error");
      setImportMessage(err instanceof Error ? err.message : "Import failed");
    }
    // reset input
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function handleClearConfirm() {
    clearAllData();
    setShowClearConfirm(false);
    onClearSuccess();
  }

  const storageBytes = (() => {
    let total = 0;
    for (const key of ["last-lesson-entries", "last-lesson-classes"]) {
      const val = localStorage.getItem(key);
      if (val) total += val.length * 2; // UTF-16
    }
    return total;
  })();

  const storageKB = (storageBytes / 1024).toFixed(1);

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
            className="fixed inset-0 bg-black/60 z-40"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: "tween", duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[540px] z-50 bg-[#F5F0E8] border-2 border-[#1C1A17] overflow-hidden"
            style={{ boxShadow: "6px 6px 0px 0px rgba(0,0,0,0.9)" }}
          >
            {/* Header */}
            <div
              className="flex items-center justify-between px-6 py-5 border-b-2 border-[#1C1A17]"
              style={{ backgroundColor: "#1C1A17" }}
            >
              <h2
                className="font-black text-2xl leading-none text-[#F5F0E8]"
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              >
                Data Management
              </h2>
              <button
                onClick={onClose}
                className="p-2 border-2 border-[#F5F0E8] text-[#F5F0E8] hover:bg-white/10 transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="px-6 py-5 space-y-6 max-h-[80vh] overflow-y-auto">

              {/* Storage Information */}
              <div>
                <h3
                  className="text-xs font-black uppercase tracking-widest text-[#888] mb-3"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Storage Information
                </h3>
                <div className="border-2 border-[#1C1A17] divide-y-2 divide-[#1C1A17]">
                  <InfoRow icon={<HardDrive size={14} />} label="Current Storage" value="Local Browser Storage" />
                  <InfoRow icon={<HardDrive size={14} />} label="Data Used" value={`~${storageKB} KB · ${lessons.length} entries`} />
                  <InfoRow icon={<Shield size={14} />} label="Privacy" value="All data stays on this device only" />
                </div>
                <div className="mt-3 flex items-start gap-2 px-3 py-2.5 border-2 border-[#e08800] bg-[#fff8e6]">
                  <AlertTriangle size={14} className="text-[#e08800] shrink-0 mt-0.5" />
                  <p
                    className="text-xs text-[#7a5200] leading-snug"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    <strong>Important:</strong> Your data will be erased if you clear browser history. Export regularly as your save backup.
                  </p>
                </div>
              </div>

              {/* Export */}
              <div>
                <h3
                  className="text-xs font-black uppercase tracking-widest text-[#888] mb-1"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Export Data
                </h3>
                <p
                  className="text-sm text-[#555] mb-3"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Download your data as a JSON file for backup. Use this often — it's your save button.
                </p>
                <motion.button
                  whileTap={{ scale: 0.97, x: 2, y: 2 }}
                  onClick={handleExport}
                  className="w-full flex items-center justify-center gap-2 py-3.5 border-2 border-[#1C1A17] bg-[#1C1A17] text-[#F5F0E8] font-black uppercase tracking-wide text-sm transition-all hover:bg-[#2e2a25]"
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    boxShadow: "3px 3px 0px 0px rgba(0,0,0,0.9)",
                  }}
                >
                  <Download size={16} />
                  Export All Data
                </motion.button>
              </div>

              {/* Import */}
              <div>
                <h3
                  className="text-xs font-black uppercase tracking-widest text-[#888] mb-1"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Import Data
                </h3>
                <p
                  className="text-sm text-[#555] mb-3"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Restore data from a previously exported JSON file. This will overwrite your current data.
                </p>

                {importStatus === "success" && (
                  <div className="mb-3 flex items-center gap-2 px-3 py-2.5 border-2 border-green-700 bg-green-50">
                    <CheckCircle size={14} className="text-green-700 shrink-0" />
                    <p className="text-xs text-green-800 font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {importMessage}
                    </p>
                  </div>
                )}
                {importStatus === "error" && (
                  <div className="mb-3 flex items-center gap-2 px-3 py-2.5 border-2 border-red-700 bg-red-50">
                    <AlertTriangle size={14} className="text-red-700 shrink-0" />
                    <p className="text-xs text-red-800 font-medium" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {importMessage}
                    </p>
                  </div>
                )}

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
                  className="w-full flex items-center justify-center gap-2 py-3.5 border-2 border-[#1C1A17] bg-transparent text-[#1C1A17] font-black uppercase tracking-wide text-sm transition-all hover:bg-[#e8e3d8]"
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    boxShadow: "3px 3px 0px 0px rgba(0,0,0,0.4)",
                  }}
                >
                  <Upload size={16} />
                  Import from JSON File
                </motion.button>
              </div>

              {/* Clear History */}
              <div className="pb-2">
                <h3
                  className="text-xs font-black uppercase tracking-widest text-[#cc2200] mb-1"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Danger Zone
                </h3>
                <p
                  className="text-sm text-[#555] mb-3"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Clear History: <span className="font-semibold text-[#cc2200]">All your data will be permanently erased.</span>
                </p>
                <AnimatePresence>
                  {!showClearConfirm ? (
                    <motion.button
                      key="clear-btn"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setShowClearConfirm(true)}
                      className="w-full flex items-center justify-center gap-2 py-3 border-2 border-[#cc2200] text-[#cc2200] bg-transparent font-black uppercase tracking-wide text-sm transition-all hover:bg-red-50"
                      style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                    >
                      <Trash2 size={15} />
                      Clear All Data
                    </motion.button>
                  ) : (
                    <motion.div
                      key="clear-confirm"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="border-2 border-[#cc2200] bg-red-50 p-4"
                    >
                      <p
                        className="text-sm font-semibold text-[#cc2200] mb-3 text-center"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                      >
                        Are you sure? This cannot be undone.
                      </p>
                      <div className="flex gap-3">
                        <button
                          onClick={() => setShowClearConfirm(false)}
                          className="flex-1 py-2.5 border-2 border-[#1C1A17] bg-transparent text-[#1C1A17] font-black uppercase text-sm hover:bg-[#e8e3d8] transition-colors"
                          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                        >
                          Cancel
                        </button>
                        <button
                          onClick={handleClearConfirm}
                          className="flex-1 py-2.5 border-2 border-[#cc2200] bg-[#cc2200] text-white font-black uppercase text-sm hover:bg-[#aa1a00] transition-colors"
                          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                        >
                          Yes, Delete All
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function InfoRow({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-white">
      <span className="text-[#888]">{icon}</span>
      <span
        className="text-xs font-black uppercase tracking-wide text-[#888] w-36 shrink-0"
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
