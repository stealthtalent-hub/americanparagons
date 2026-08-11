import React from "react";

export function Checkbox({ label, checked, onChange, disabled, tone = "default", style, ...rest }) {
  const inverse = tone === "inverse";
  return (
    <label style={{
      display: "inline-flex", alignItems: "flex-start", gap: "10px",
      cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.45 : 1, ...style }}>
      <input type="checkbox" checked={checked} onChange={onChange} disabled={disabled} {...rest}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} />
      <span aria-hidden style={{
        width: "18px", height: "18px", flex: "0 0 18px", marginTop: "2px",
        borderRadius: "var(--r-sm)",
        border: `1px solid ${checked ? "var(--gold-600)" : inverse ? "var(--line-on-dark)" : "var(--line-strong)"}`,
        background: checked ? "var(--gold-500)" : inverse ? "rgba(255,255,255,0.04)" : "var(--surface-raised)",
        display: "flex", alignItems: "center", justifyContent: "center",
        color: "var(--ink-900)", fontSize: "12px", lineHeight: 1,
        transition: "background var(--dur) var(--ease), border-color var(--dur) var(--ease)",
      }}>{checked ? "✓" : ""}</span>
      <span style={{ fontFamily: "var(--font-sans)", fontSize: "15px",
        color: inverse ? "var(--cream-500)" : "var(--text-primary)" }}>{label}</span>
    </label>
  );
}
