import React from "react";

export function Tag({ children, onRemove, active = false, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <span {...rest}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: "inline-flex", alignItems: "center", gap: "8px",
        padding: "6px 12px", borderRadius: "var(--r-pill)",
        fontFamily: "var(--font-sans)", fontSize: "13px", fontWeight: 500, lineHeight: 1,
        background: active ? "var(--navy-900)" : "transparent",
        color: active ? "var(--cream-500)" : "var(--text-secondary)",
        border: `1px solid ${active ? "var(--navy-900)" : hover ? "var(--gold-500)" : "var(--line-hairline)"}`,
        transition: "all var(--dur) var(--ease)", cursor: rest.onClick ? "pointer" : "default", ...style,
      }}>
      {children}
      {onRemove && (
        <button onClick={(e) => { e.stopPropagation(); onRemove(e); }} aria-label="Remove"
          style={{ background: "none", border: "none", padding: 0, cursor: "pointer",
                   color: "inherit", fontSize: "14px", lineHeight: 1, opacity: 0.6 }}>×</button>
      )}
    </span>
  );
}
