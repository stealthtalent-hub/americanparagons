import React from "react";

const TIERS = {
  gold:   { fill: "var(--gild)",      ring: "var(--gold-600)",   fg: "var(--ink-900)", label: "Gold" },
  silver: { fill: "var(--silverleaf)",ring: "var(--silver-600)", fg: "var(--ink-900)", label: "Silver" },
  bronze: { fill: "var(--bronzeleaf)",ring: "var(--bronze-600)", fg: "#2A1608",        label: "Bronze" },
};
const SIZES = { sm: 28, md: 40, lg: 64 };

export function Medal({ tier = "gold", size = "md", value, showLabel = false, style, ...rest }) {
  const t = TIERS[tier] || TIERS.gold;
  const d = SIZES[size] || SIZES.md;
  return (
    <span {...rest} style={{ display: "inline-flex", alignItems: "center", gap: "10px", ...style }}>
      <span aria-label={t.label} style={{
        width: d, height: d, borderRadius: "var(--r-circle)", background: t.fill,
        border: `1px solid ${t.ring}`, boxShadow: "var(--shadow-xs)",
        display: "inline-flex", alignItems: "center", justifyContent: "center",
        fontFamily: "var(--font-mono)", fontWeight: 600, fontVariantNumeric: "tabular-nums",
        fontSize: d <= 28 ? "11px" : d <= 40 ? "14px" : "22px", color: t.fg, letterSpacing: "0.02em",
      }}>{value != null ? value : ""}</span>
      {showLabel && (
        <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", fontWeight: 600,
          letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--text-secondary)" }}>{t.label}</span>
      )}
    </span>
  );
}
