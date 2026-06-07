import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "#000000",
        padding: "40px 24px 32px",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        fontFamily: "'Space Grotesk', sans-serif",
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {/* Tagline */}
      <p style={{ textAlign: "center", fontSize: "14px", color: "#ffffff", margin: 0 }}>
        Made with{" "}
        <span
          style={{ color: "#ef4444", display: "inline-block", animation: "pulse 2s infinite" }}
        >
          ♥
        </span>{" "}
        in Montague, PEI
      </p>

      {/* Branding block */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px" }}>
        <span
          style={{
            fontFamily: "'Bricolage Grotesque', 'Arial Black', sans-serif",
            fontWeight: 900,
            fontSize: "clamp(2rem, 5vw, 3rem)",
            letterSpacing: "-0.02em",
            color: "#ffffff",
            lineHeight: 1,
          }}
        >
          Nejo Apps
        </span>
        <span
          style={{
            fontSize: "12px",
            color: "#aaaaaa",
            textTransform: "uppercase",
            letterSpacing: "0.18em",
          }}
        >
          from Nejo Studios
        </span>
      </div>

      {/* Copyright */}
      <p style={{ textAlign: "center", fontSize: "14px", color: "#aaaaaa", margin: 0 }}>
        © 2026{" "}
        <a
          href="https://nejostudios.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "#aaaaaa", textDecoration: "none" }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#ffffff")}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#aaaaaa")}
        >
          Nejo Studios
        </a>
        . All rights reserved.
      </p>

      {/* Bottom bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
          paddingTop: "8px",
          borderTop: "1px solid #333333",
        }}
      >
        {/* Left: Privacy & Terms */}
        <div style={{ display: "flex", gap: "16px" }}>
          <Link
            to="/privacy"
            style={{
              fontSize: "14px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#ffffff",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#aaaaaa")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#ffffff")}
          >
            Privacy
          </Link>
          <Link
            to="/terms"
            style={{
              fontSize: "14px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              color: "#ffffff",
              textDecoration: "none",
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#aaaaaa")}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#ffffff")}
          >
            Terms
          </Link>
        </div>

        {/* Right: Local Storage Apps */}
        <a
          href="https://localstorageapps.com"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            fontSize: "12px",
            color: "#aaaaaa",
            textTransform: "uppercase",
            letterSpacing: "0.15em",
            textDecoration: "none",
          }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#ffffff")}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.color = "#aaaaaa")}
        >
          Local Storage Apps
        </a>
      </div>
    </footer>
  );
}
