import React from "react";

export function Section({ eyebrow, title, lede, tone = "paper", center = false, children, style }) {
  const inverse = tone === "field";
  return (
    <section style={{
      background: inverse ? "var(--navy-900)" : tone === "quiet" ? "var(--cream-300)" : "var(--surface-page)",
      padding: "96px 0", ...style }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "0 var(--gutter)" }}>
        {(eyebrow || title) && (
          <div style={{ maxWidth: center ? "680px" : "760px", margin: center ? "0 auto" : undefined,
            textAlign: center ? "center" : "left", marginBottom: "48px" }}>
            <Rule align={center ? "center" : "left"} />
            {eyebrow && <div className="ap-eyebrow" style={{ marginTop: "18px",
              color: inverse ? "var(--gold-400)" : "var(--gold-700)" }}>{eyebrow}</div>}
            {title && <h2 style={{ margin: "14px 0 0", fontFamily: "var(--font-display)", fontWeight: 600,
              fontSize: "39px", lineHeight: 1.1, letterSpacing: "0.02em", textWrap: "balance",
              color: inverse ? "var(--cream-500)" : "var(--text-primary)" }}>{title}</h2>}
            {lede && <p style={{ margin: "16px 0 0", fontFamily: "var(--font-sans)", fontWeight: 300,
              fontSize: "19px", lineHeight: 1.65, textWrap: "pretty",
              color: inverse ? "var(--text-inverse-muted)" : "var(--text-secondary)" }}>{lede}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
