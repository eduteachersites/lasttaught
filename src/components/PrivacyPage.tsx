import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function PrivacyPage() {
  return (
    <div
      style={{ backgroundColor: "#1C1A17", minHeight: "100vh", display: "flex", flexDirection: "column" }}
    >
      <Navbar />

      {/* Content */}
      <div
        style={{
          flex: 1,
          maxWidth: "680px",
          margin: "0 auto",
          padding: "56px 32px",
          fontFamily: "'Outfit', sans-serif",
          color: "#F5F0E8",
        }}
      >
        <h1
          style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(2.5rem, 6vw, 4rem)",
            letterSpacing: "-0.02em",
            lineHeight: 1,
            marginBottom: "16px",
            color: "#FF4F3B",
          }}
        >
          Privacy Policy
        </h1>
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "12px",
            color: "#888",
            marginBottom: "48px",
            letterSpacing: "0.05em",
          }}
        >
          Effective: January 1, 2026
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "32px", color: "#ccc", fontSize: "16px", lineHeight: "1.75" }}>
          <section>
            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: "20px",
                color: "#F5F0E8",
                marginBottom: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              The Short Version
            </h2>
            <p>
              <strong style={{ color: "#F5F0E8" }}>We collect nothing.</strong> Last Thing I Taught
              stores all your data locally on your device using your browser's Local Storage. No
              data is ever sent to a server, no analytics are tracked, no accounts are created, and
              no cookies are set.
            </p>
          </section>

          <div style={{ borderTop: "2px solid #333028" }} />

          <section>
            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: "20px",
                color: "#F5F0E8",
                marginBottom: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Data Storage
            </h2>
            <p>
              All lesson entries, class configurations, and app settings are stored exclusively in
              your browser's <strong style={{ color: "#F5F0E8" }}>Local Storage</strong>. This data
              never leaves your device. Clearing your browser data or using a different browser or
              device will result in data loss — which is why we provide an export feature.
            </p>
          </section>

          <div style={{ borderTop: "2px solid #333028" }} />

          <section>
            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: "20px",
                color: "#F5F0E8",
                marginBottom: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              No Tracking, No Analytics
            </h2>
            <p>
              We do not use Google Analytics, Mixpanel, or any other tracking or analytics service.
              We have no idea how many people use this app, and honestly, we're fine with that.
            </p>
          </section>

          <div style={{ borderTop: "2px solid #333028" }} />

          <section>
            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: "20px",
                color: "#F5F0E8",
                marginBottom: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              No Personal Information
            </h2>
            <p>
              We do not collect your name, email address, location, IP address, or any other
              personal information. There is no account system and no login.
            </p>
          </section>

          <div style={{ borderTop: "2px solid #333028" }} />

          <section>
            <h2
              style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontWeight: 800,
                fontSize: "20px",
                color: "#F5F0E8",
                marginBottom: "12px",
                textTransform: "uppercase",
                letterSpacing: "0.05em",
              }}
            >
              Contact
            </h2>
            <p>
              Questions? You can reach Nejo Studios at{" "}
              <a
                href="https://nejostudios.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#FF4F3B", textDecoration: "none" }}
              >
                nejostudios.com
              </a>
              .
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
