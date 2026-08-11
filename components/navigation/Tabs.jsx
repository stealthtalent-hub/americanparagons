import React from "react";

export function Tabs({ items = [], value, onChange, tone = "default", style, ...rest }) {
  const inverse = tone === "inverse";
  const active = value != null ? value : (items[0] && (items[0].value || items[0]));
  return (
    <div {...rest} role="tablist" style={{
      display: "flex", gap: "28px",
      borderBottom: `1px solid ${inverse ? "var(--line-on-dark)" : "var(--line-hairline)"}`, ...style }}>
      {items.map((it) => {
        const v = typeof it === "string" ? it : it.value;
        const l = typeof it === "string" ? it : it.label;
        const on = v === active;
        return (
          <button key={v} role="tab" aria-selected={on} onClick={() => onChange && onChange(v)}
            style={{
              background: "none", border: "none", padding: "0 0 12px", cursor: "pointer",
              fontFamily: "var(--font-sans)", fontSize: "13px", fontWeight: 600,
              letterSpacing: "0.14em", textTransform: "uppercase",
              color: on ? (inverse ? "var(--gold-400)" : "var(--text-primary)")
                        : (inverse ? "var(--text-inverse-muted)" : "var(--text-muted)"),
              borderBottom: `2px solid ${on ? "var(--gold-500)" : "transparent"}`,
              marginBottom: "-1px",
              transition: "color var(--dur) var(--ease), border-color var(--dur) var(--ease)",
            }}>{l}</button>
        );
      })}
    </div>
  );
}
