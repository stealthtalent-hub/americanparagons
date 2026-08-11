import React from "react";

const TONES = {
  gold:   { bg: "var(--surface-gold-wash)", fg: "var(--gold-700)",   bd: "var(--gold-400)" },
  navy:   { bg: "var(--navy-900)",          fg: "var(--cream-500)",  bd: "var(--navy-900)" },
  neutral:{ bg: "var(--cream-300)",         fg: "var(--text-secondary)", bd: "var(--line-hairline)" },
  success:{ bg: "var(--success-soft)",      fg: "var(--success)",    bd: "transparent" },
  danger: { bg: "var(--danger-soft)",       fg: "var(--danger)",     bd: "transparent" },
  info:   { bg: "var(--info-soft)",         fg: "var(--info)",       bd: "transparent" },
};

export function Badge({ children, tone = "neutral", uppercase = true, style, ...rest }) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <span {...rest} style={{
      display: "inline-flex", alignItems: "center", gap: "6px",
      padding: uppercase ? "5px 10px 4px" : "5px 10px",
      fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 600,
      letterSpacing: uppercase ? "0.12em" : "0.02em",
      textTransform: uppercase ? "uppercase" : "none",
      lineHeight: 1, borderRadius: "var(--r-sm)",
      background: t.bg, color: t.fg, border: `1px solid ${t.bd}`, ...style,
    }}>{children}</span>
  );
}
