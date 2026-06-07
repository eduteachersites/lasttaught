import { Link } from "react-router-dom";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

export default function TermsPage() {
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
          Terms of Use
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
              About This App
            </h2>
            <p>
              <strong style={{ color: "#F5F0E8" }}>Last Thing I Taught</strong> is a product of{" "}
              <a
                href="https://nejostudios.com"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "#FF4F3B", textDecoration: "none" }}
              >
                Nejo Studios
              </a>
              , a small independent studio based in Montague, PEI, Canada. This app is designed to
              help teachers track lesson progress across rotating school schedules.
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
              Use of the App
            </h2>
            <p>
              Last Thing I Taught is provided free of charge for personal, educational use. You may
              use it to track your own lesson history. You may not reverse-engineer, redistribute,
              or resell this application or its code without written permission from Nejo Studios.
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
              Your Data
            </h2>
            <p>
              All data you enter into the app is stored locally on your device. Nejo Studios has no
              access to your data. You are solely responsible for backing up and maintaining your
              lesson records. We recommend using the export feature regularly.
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
              No Warranty
            </h2>
            <p>
              This app is provided "as is" without warranty of any kind. Nejo Studios is not liable
              for any loss of data, interruption of service, or any other damages arising from the
              use of this application. Use it, love it, but back up your data.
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
              Changes to These Terms
            </h2>
            <p>
              Nejo Studios reserves the right to update these terms at any time. Continued use of
              the app after changes constitutes acceptance of the revised terms.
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
              For any questions regarding these terms, please visit{" "}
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
