import React from "react";

const TONES = {
  neutral: { accent: "var(--silver-500)", icon: "·" },
  success: { accent: "var(--success)", icon: "✓" },
  danger:  { accent: "var(--danger)", icon: "!" },
  gold:    { accent: "var(--gold-500)", icon: "★" },
};

export function Toast({ title, description, tone = "neutral", onDismiss, style, ...rest }) {
  const t = TONES[tone] || TONES.neutral;
  return (
    <div {...rest} role="status" style={{
      display: "flex", alignItems: "flex-start", gap: "12px",
      minWidth: "300px", maxWidth: "420px", padding: "14px 16px",
      background: "var(--navy-900)", color: "var(--cream-500)",
      border: "1px solid var(--line-on-dark)", borderLeft: `3px solid ${t.accent}`,
      borderRadius: "var(--r-md)", boxShadow: "var(--shadow-lg)", ...style }}>
      <span aria-hidden style={{ color: t.accent, fontSize: "13px", lineHeight: "20px" }}>{t.icon}</span>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: "var(--font-sans)", fontSize: "14px", fontWeight: 600, lineHeight: 1.4 }}>{title}</div>
        {description && <div style={{ marginTop: "3px", fontFamily: "var(--font-sans)", fontSize: "13px",
          color: "var(--text-inverse-muted)", lineHeight: 1.5 }}>{description}</div>}
      </div>
      {onDismiss && <button onClick={onDismiss} aria-label="Dismiss" style={{ background: "none", border: "none",
        color: "var(--text-inverse-muted)", cursor: "pointer", fontSize: "15px", lineHeight: 1, padding: 0 }}>×</button>}
    </div>
  );
}
