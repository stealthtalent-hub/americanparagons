import React from "react";

export function Stat({ value, label, sublabel, tone = "default", align = "left", style, ...rest }) {
  const color = tone === "inverse" ? "var(--cream-500)" : tone === "gold" ? "var(--gold-700)" : "var(--text-primary)";
  const meta = tone === "inverse" ? "var(--text-inverse-muted)" : "var(--text-muted)";
  return (
    <div {...rest} style={{ textAlign: align, ...style }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "44px",
        lineHeight: 1, letterSpacing: "0.01em", color,
        fontVariantNumeric: "tabular-nums" }}>{value}</div>
      <div style={{ marginTop: "10px", fontFamily: "var(--font-sans)", fontSize: "12px", fontWeight: 600,
        letterSpacing: "0.16em", textTransform: "uppercase",
        color: tone === "inverse" ? "var(--gold-400)" : "var(--gold-700)" }}>{label}</div>
      {sublabel && <div style={{ marginTop: "6px", fontFamily: "var(--font-sans)", fontSize: "14px", color: meta }}>{sublabel}</div>}
    </div>
  );
}
