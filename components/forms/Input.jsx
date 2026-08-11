import React from "react";

export function Input({ label, hint, error, prefix, suffix, id, tone = "default", style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const uid = id || React.useId();
  const inverse = tone === "inverse";
  const borderColor = error ? "var(--danger)" : focus ? "var(--gold-500)" : inverse ? "var(--line-on-dark)" : "var(--line-hairline)";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px", ...style }}>
      {label && (
        <label htmlFor={uid} style={{
          fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 600, letterSpacing: "0.16em",
          textTransform: "uppercase", color: inverse ? "var(--text-inverse-muted)" : "var(--text-muted)" }}>{label}</label>
      )}
      <div style={{
        display: "flex", alignItems: "center", gap: "8px", padding: "0 12px",
        background: inverse ? "rgba(255,255,255,0.04)" : "var(--surface-raised)",
        border: `1px solid ${borderColor}`, borderRadius: "var(--r-md)",
        boxShadow: focus ? "var(--focus-ring)" : "none",
        transition: "border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease)",
      }}>
        {prefix && <span style={{ color: "var(--text-muted)", display: "flex" }}>{prefix}</span>}
        <input id={uid} {...rest}
          onFocus={(e) => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
          onBlur={(e) => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
          style={{
            flex: 1, minWidth: 0, border: "none", outline: "none", background: "transparent",
            padding: "12px 0", fontFamily: "var(--font-sans)", fontSize: "15px",
            color: inverse ? "var(--cream-500)" : "var(--text-primary)",
          }} />
        {suffix && <span style={{ color: "var(--text-muted)", display: "flex" }}>{suffix}</span>}
      </div>
      {(hint || error) && (
        <span style={{ fontFamily: "var(--font-sans)", fontSize: "13px",
          color: error ? "var(--danger)" : inverse ? "var(--text-inverse-muted)" : "var(--text-muted)" }}>{error || hint}</span>
      )}
    </div>
  );
}
