import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, X } from "lucide-react";

const STORAGE_KEY = "donation-popup-shown";
const LOCKOUT_MS = 5 * 1000; // 5 seconds before user can close
const DELAY_MS = 10 * 60 * 1000; // 10 minutes

export function DonationPopup() {
  const [visible, setVisible] = useState(false);
  const [canClose, setCanClose] = useState(false);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    const timer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem(STORAGE_KEY, "1");

      // Allow closing after LOCKOUT_MS
      const lockTimer = setTimeout(() => {
        setCanClose(true);
      }, LOCKOUT_MS);

      return () => clearTimeout(lockTimer);
    }, DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  // Countdown ticker
  useEffect(() => {
    if (!visible || canClose) return;
    if (countdown <= 0) return;

    const interval = setInterval(() => {
      setCountdown((c) => {
        if (c <= 1) {
          clearInterval(interval);
          return 0;
        }
        return c - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [visible, canClose]);

  function close() {
    if (!canClose) return;
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Backdrop — not clickable until canClose */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={canClose ? close : undefined}
            className="fixed inset-0 z-50"
            style={{
              backgroundColor: "rgba(0,0,0,0.75)",
              cursor: canClose ? "pointer" : "default",
            }}
          />

          {/* Popup */}
          <motion.div
            key="popup"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <div
              className="pointer-events-auto relative w-[80vw] max-w-2xl border-4 border-[#F5F0E8] p-8 md:p-12"
              style={{
                backgroundColor: "#1C1A17",
                boxShadow: "8px 8px 0px 0px #F5F0E8",
              }}
            >
              {/* Close button */}
              <button
                onClick={close}
                disabled={!canClose}
                className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 border-2 text-xs font-black uppercase tracking-wide transition-all"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  borderColor: canClose ? "#F5F0E8" : "#555",
                  color: canClose ? "#F5F0E8" : "#555",
                  backgroundColor: "transparent",
                  cursor: canClose ? "pointer" : "not-allowed",
                }}
              >
                {canClose ? (
                  <>
                    <X size={12} /> Close
                  </>
                ) : (
                  <>
                    <X size={12} /> Close in {countdown}s
                  </>
                )}
              </button>

              {/* Heart icon */}
              <div className="mb-6">
                <div
                  className="inline-flex items-center justify-center w-14 h-14 border-2 border-[#FF4F3B]"
                  style={{ backgroundColor: "#FF4F3B22" }}
                >
                  <Heart size={28} color="#FF4F3B" fill="#FF4F3B" />
                </div>
              </div>

              {/* Headline */}
              <h2
                className="text-[#F5F0E8] mb-4 leading-tight"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontWeight: 900,
                  fontSize: "clamp(1.6rem, 4vw, 2.6rem)",
                }}
              >
                Support Local Storage Apps.
                <br />
                <span style={{ color: "#5B9BD5" }}>
                  Keep this website on the internet.
                </span>
              </h2>

              {/* Body */}
              <p
                className="text-[#C8C0B0] mb-8 leading-relaxed"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "clamp(0.95rem, 1.8vw, 1.15rem)",
                }}
              >
                If you haven't done so already, please support us by making a
                donation of <strong className="text-[#F5F0E8]">$5 or more</strong> to
                cover the cost of development, hosting, and adding new features.
                Every contribution keeps this free tool alive and growing.
              </p>

              {/* Donate button */}
              <a
                href="https://ko-fi.com/nejoapps"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 w-full py-5 border-4 border-[#FF4F3B] font-black uppercase tracking-widest text-white transition-all hover:scale-[1.02] active:scale-[0.98]"
                style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
                  backgroundColor: "#FF4F3B",
                  boxShadow: "6px 6px 0px 0px #8B0000",
                  textDecoration: "none",
                }}
              >
                <Heart size={20} fill="white" />
                Donate on Ko-fi
                <Heart size={20} fill="white" />
              </a>

              <p
                className="mt-4 text-center text-[#666]"
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "0.8rem",
                }}
              >
                You'll be taken to Ko-fi.com — a safe, trusted donation platform.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
