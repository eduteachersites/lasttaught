import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Database, Info, XCircle, Heart, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AboutModal } from "@/components/AboutModal";

interface NavbarProps {
  /** If provided, called directly; otherwise navigates to /app with action param */
  onCancellation?: () => void;
  /** If provided, called directly; otherwise navigates to /app with action param */
  onNewEntry?: () => void;
  /** If provided, renders the Data Management button (navigates to /data by default) */
  onDataManagement?: () => void;
  /** Set to false to hide the Data Management nav button entirely */
  showDataManagement?: boolean;
}

export function Navbar({ onCancellation, onNewEntry, onDataManagement, showDataManagement }: NavbarProps) {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isDataPage = location.pathname === "/data";
  const isAppPage = location.pathname === "/app";

  function handleDataManagement() {
    if (onDataManagement) {
      onDataManagement();
    } else {
      navigate("/data");
    }
  }

  function handleCancellation() {
    if (onCancellation) {
      onCancellation();
    } else {
      navigate("/app?action=cancellation");
    }
  }

  function handleNewEntry() {
    if (onNewEntry) {
      onNewEntry();
    } else {
      navigate("/app?action=new-entry");
    }
  }

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="sticky top-0 z-30 flex items-center justify-between px-6 md:px-10 py-4 border-b-2 border-[#2a2723]"
        style={{ backgroundColor: "#1C1A17" }}
      >
        {/* Logo */}
        <a href="https://lastthingitaught.com" className="flex-shrink-0">
          <span
            className="font-black text-[#F5F0E8] leading-none"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: "clamp(1rem, 2vw, 1.3rem)",
              fontWeight: 900,
            }}
          >
            Last Thing I{" "}
            <span style={{ color: "#FF4F3B" }}>Taught</span>
          </span>
        </a>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-wrap justify-end">
          {/* Donate */}
          <motion.button
            whileTap={{ scale: 0.95, x: 2, y: 2 }}
            onClick={() => setDonateOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 border-2 font-black uppercase text-xs tracking-wide text-white"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              backgroundColor: "#FF4F3B",
              borderColor: "#8B0000",
              boxShadow: "2px 2px 0px 0px #8B0000",
            }}
          >
            <Heart size={13} fill="white" />
            Donate
          </motion.button>
          {/* About — always shown */}
          <motion.button
            whileTap={{ scale: 0.95, x: 2, y: 2 }}
            onClick={() => setAboutOpen(true)}
            className="flex items-center gap-1.5 px-3 py-2 border-2 border-[#555] text-[#aaa] font-black uppercase text-xs tracking-wide transition-all hover:border-[#F5F0E8] hover:text-[#F5F0E8]"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              backgroundColor: "transparent",
            }}
          >
            <Info size={13} />
            About
          </motion.button>

          {/* Data Management — hidden when already on /data */}
          {!isDataPage && showDataManagement !== false && (
            <motion.button
              whileTap={{ scale: 0.95, x: 2, y: 2 }}
              onClick={handleDataManagement}
              className="flex items-center gap-1.5 px-3 py-2 border-2 border-[#555] text-[#aaa] font-black uppercase text-xs tracking-wide transition-all hover:border-[#F5F0E8] hover:text-[#F5F0E8]"
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                backgroundColor: "transparent",
              }}
            >
              <Database size={13} />
              Data
            </motion.button>
          )}

          {/* Cancellation — always shown */}
          <motion.button
            whileTap={{ scale: 0.95, x: 2, y: 2 }}
            onClick={handleCancellation}
            className="flex items-center gap-1.5 px-3 py-2 border-2 font-black uppercase text-xs tracking-wide text-white"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              backgroundColor: "#CC0000",
              borderColor: "#8B0000",
              boxShadow: "2px 2px 0px 0px #8B0000",
            }}
          >
            <XCircle size={14} />
            Cancellation
          </motion.button>

          {/* New Entry — always shown */}
          <motion.button
            whileTap={{ scale: 0.95, x: 2, y: 2 }}
            onClick={handleNewEntry}
            className="flex items-center gap-1.5 px-4 py-2 border-2 border-[#F5F0E8] text-[#1C1A17] font-black uppercase text-xs tracking-wide"
            style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              backgroundColor: "#F5F0E8",
              boxShadow: "2px 2px 0px 0px rgba(255,255,255,0.3)",
            }}
          >
            <Plus size={14} />
            New Entry
          </motion.button>
        </div>
      </motion.nav>

      <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />

      {/* Donate mini-modal */}
      <AnimatePresence>
        {donateOpen && (
          <>
            <motion.div
              key="donate-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDonateOpen(false)}
              className="fixed inset-0 z-50"
              style={{ backgroundColor: "rgba(0,0,0,0.75)" }}
            />
            <motion.div
              key="donate-popup"
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
            >
              <div
                className="pointer-events-auto relative w-[80vw] max-w-lg border-4 border-[#F5F0E8] p-8"
                style={{
                  backgroundColor: "#1C1A17",
                  boxShadow: "8px 8px 0px 0px #F5F0E8",
                }}
              >
                <button
                  onClick={() => setDonateOpen(false)}
                  className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 border-2 border-[#F5F0E8] text-[#F5F0E8] text-xs font-black uppercase tracking-wide hover:bg-[#F5F0E8] hover:text-[#1C1A17] transition-all"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  <X size={12} /> Close
                </button>

                <div className="mb-5">
                  <div
                    className="inline-flex items-center justify-center w-12 h-12 border-2 border-[#FF4F3B]"
                    style={{ backgroundColor: "#FF4F3B22" }}
                  >
                    <Heart size={22} color="#FF4F3B" fill="#FF4F3B" />
                  </div>
                </div>

                <h2
                  className="text-[#F5F0E8] mb-3 leading-tight"
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontWeight: 900,
                    fontSize: "clamp(1.3rem, 3vw, 1.9rem)",
                  }}
                >
                  Support Local Storage Apps.{" "}
                  <span style={{ color: "#FF4F3B" }}>
                    Keep this website on the internet.
                  </span>
                </h2>

                <p
                  className="text-[#C8C0B0] mb-6 leading-relaxed"
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    fontSize: "clamp(0.85rem, 1.6vw, 1rem)",
                  }}
                >
                  If you haven't done so already, please support us with a donation of{" "}
                  <strong className="text-[#F5F0E8]">$5 or more</strong> to cover
                  development, hosting, and new features.
                </p>

                <a
                  href="https://ko-fi.com/nejoapps"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 w-full py-4 border-4 border-[#FF4F3B] font-black uppercase tracking-widest text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
                  style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: "clamp(0.9rem, 2vw, 1.15rem)",
                    backgroundColor: "#FF4F3B",
                    boxShadow: "5px 5px 0px 0px #8B0000",
                    textDecoration: "none",
                  }}
                >
                  <Heart size={18} fill="white" />
                  Donate on Ko-fi
                  <Heart size={18} fill="white" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
