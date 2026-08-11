import React from "react";

export function Dialog({ open, title, eyebrow, children, footer, onClose, width = "520px" }) {
  if (!open) return null;
  return (
    <div role="dialog" aria-modal="true" onClick={onClose}
      style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex",
        alignItems: "center", justifyContent: "center", padding: "24px",
        background: "rgba(4,2,26,0.62)", animation: "none" }}>
      <div onClick={(e) => e.stopPropagation()}
        style={{ width: "100%", maxWidth: width, background: "var(--surface-raised)",
          borderRadius: "var(--r-lg)", borderTop: "3px solid var(--gold-500)",
          boxShadow: "var(--shadow-lg)", padding: "32px" }}>
        {eyebrow && <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 600,
          letterSpacing: "0.24em", textTransform: "uppercase", color: "var(--gold-700)",
          marginBottom: "10px" }}>{eyebrow}</div>}
        {title && <h2 style={{ margin: "0 0 12px", fontFamily: "var(--font-display)", fontWeight: 600,
          fontSize: "27px", lineHeight: 1.15, letterSpacing: "0.02em", color: "var(--text-primary)" }}>{title}</h2>}
        <div style={{ fontFamily: "var(--font-sans)", fontSize: "15px", lineHeight: 1.6,
          color: "var(--text-secondary)" }}>{children}</div>
        {footer && <div style={{ display: "flex", justifyContent: "flex-end", gap: "12px",
          marginTop: "28px" }}>{footer}</div>}
      </div>
    </div>
  );
}
