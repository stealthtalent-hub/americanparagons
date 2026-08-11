import React from "react";

export function Switch({ label, checked, onChange, disabled, style, ...rest }) {
  return (
    <label style={{ display: "inline-flex", alignItems: "center", gap: "12px",
      cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.45 : 1, ...style }}>
      <input type="checkbox" role="switch" checked={checked} onChange={onChange} disabled={disabled} {...rest}
        style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} />
      <span aria-hidden style={{
        width: "42px", height: "24px", borderRadius: "var(--r-pill)", padding: "2px",
        background: checked ? "var(--gold-500)" : "var(--silver-400)",
        border: `1px solid ${checked ? "var(--gold-600)" : "var(--silver-500)"}`,
        display: "inline-flex", alignItems: "center",
        transition: "background var(--dur) var(--ease), border-color var(--dur) var(--ease)",
      }}>
        <span style={{ width: "18px", height: "18px", borderRadius: "var(--r-circle)",
          background: checked ? "var(--navy-900)" : "var(--surface-raised)",
          boxShadow: "var(--shadow-xs)",
          transform: checked ? "translateX(18px)" : "translateX(0)",
          transition: "transform var(--dur) var(--ease), background var(--dur) var(--ease)" }} />
      </span>
      {label && <span style={{ fontFamily: "var(--font-sans)", fontSize: "15px" }}>{label}</span>}
    </label>
  );
}
