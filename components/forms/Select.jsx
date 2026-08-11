import React from "react";

export function Select({ label, hint, options = [], tone = "default", id, style, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const uid = id || React.useId();
  const inverse = tone === "inverse";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px", ...style }}>
      {label && <label htmlFor={uid} style={{
        fontFamily: "var(--font-sans)", fontSize: "11px", fontWeight: 600, letterSpacing: "0.16em",
        textTransform: "uppercase", color: inverse ? "var(--text-inverse-muted)" : "var(--text-muted)" }}>{label}</label>}
      <div style={{ position: "relative" }}>
        <select id={uid} {...rest}
          onFocus={() => setFocus(true)} onBlur={() => setFocus(false)}
          style={{
            width: "100%", appearance: "none", padding: "12px 36px 12px 12px",
            fontFamily: "var(--font-sans)", fontSize: "15px",
            color: inverse ? "var(--cream-500)" : "var(--text-primary)",
            background: inverse ? "rgba(255,255,255,0.04)" : "var(--surface-raised)",
            border: `1px solid ${focus ? "var(--gold-500)" : inverse ? "var(--line-on-dark)" : "var(--line-hairline)"}`,
            borderRadius: "var(--r-md)", outline: "none",
            boxShadow: focus ? "var(--focus-ring)" : "none",
            transition: "border-color var(--dur) var(--ease), box-shadow var(--dur) var(--ease)",
          }}>
          {options.map((o) => {
            const v = typeof o === "string" ? o : o.value;
            const l = typeof o === "string" ? o : o.label;
            return <option key={v} value={v}>{l}</option>;
          })}
        </select>
        <span aria-hidden style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)",
          pointerEvents: "none", color: "var(--text-muted)", fontSize: "10px" }}>▾</span>
      </div>
      {hint && <span style={{ fontFamily: "var(--font-sans)", fontSize: "13px",
        color: inverse ? "var(--text-inverse-muted)" : "var(--text-muted)" }}>{hint}</span>}
    </div>
  );
}
