import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AboutModal({ isOpen, onClose }: AboutModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40"
            style={{ backgroundColor: "rgba(28,26,23,0.85)" }}
          />
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
          >
            <div
              className="relative w-full max-w-xl border-4 border-[#F5F0E8] p-0 overflow-hidden"
              style={{ backgroundColor: "#1C1A17" }}
            >
              {/* Header stripe */}
              <div
                className="px-8 pt-7 pb-5 border-b-4 border-[#F5F0E8] flex items-start justify-between gap-4"
                style={{ backgroundColor: "#FF4F3B" }}
              >
                <h2
                  className="font-black text-2xl leading-none text-[#1C1A17] uppercase tracking-tight"
                  style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                >
                  About This App
                </h2>
                <button
                  onClick={onClose}
                  className="mt-0.5 text-[#1C1A17] hover:opacity-70 transition-opacity flex-shrink-0"
                >
                  <X size={20} strokeWidth={3} />
                </button>
              </div>

              {/* Body */}
              <div className="px-8 py-8 space-y-6">
                {/* Hero quote */}
                <p
                  className="text-[#F5F0E8] text-lg leading-relaxed italic"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  "What was the last thing I did with that class before the big
                  interruption and the Christmas concert and the science fair and
                  the snow day?{" "}
                  <span
                    className="not-italic font-black text-[#FF4F3B]"
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                  >
                    Oh yeah. That's what it was.
                  </span>
                  "
                </p>

                <div
                  className="border-t-2 border-[#333028]"
                />

                <div
                  className="space-y-4 text-[#bbb] text-sm leading-relaxed"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  <p>
                    <strong className="text-[#F5F0E8]">Last Thing I Taught</strong>{" "}
                    exists because teachers operate in a world of beautiful,
                    relentless interruptions. A rotating 6-day schedule means Day 3
                    last week was actually two Tuesdays ago, and that was after the
                    assembly, which ran long, which pushed the class to Thursday,
                    which was the day of the fire drill.
                  </p>
                  <p>
                    You're not forgetful. The calendar is just genuinely unhinged.
                  </p>
                  <p>
                    This app does one thing:{" "}
                    <strong className="text-[#F5F0E8]">
                      it remembers the last lesson
                    </strong>{" "}
                    so you can walk into any room, any day, and pick up exactly
                    where you left off — without staring at a blank page in your
                    planner wondering if Day 4 already happened or not.
                  </p>
                  <p>
                    No syncing. No accounts. No subscription. No dark pattern
                    designed to make you forget you're paying for it. Just a
                    brutally simple log that lives on your device and does what it
                    says on the tin.
                  </p>
                </div>

                <div className="border-t-2 border-[#333028]" />

                <p
                  className="text-[#555] text-xs"
                  style={{ fontFamily: "'JetBrains Mono', monospace" }}
                >
                  Built for teachers. By someone who has definitely asked "wait,
                  did we already do fractions?" more than once.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
