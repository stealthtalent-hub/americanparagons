import React from "react";

export function Card({ children, variant = "paper", interactive = false, padding = "24px", style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const base = {
    paper: { background: "var(--surface-raised)", color: "var(--text-primary)",
             border: "1px solid var(--line-hairline)", boxShadow: "var(--shadow-sm)" },
    field: { background: "var(--surface-inverse)", color: "var(--text-inverse)",
             border: "1px solid var(--line-on-dark)", boxShadow: "none" },
    laureled: { background: "var(--surface-raised)", color: "var(--text-primary)",
             border: "1px solid var(--line-hairline)", borderTop: "3px solid var(--gold-500)",
             boxShadow: "var(--shadow-md)" },
    quiet: { background: "var(--surface-sunken)", color: "var(--text-primary)",
             border: "1px solid transparent", boxShadow: "none" },
  }[variant];

  return (
    <div {...rest}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        borderRadius: "var(--r-lg)", padding, position: "relative",
        transition: "box-shadow var(--dur) var(--ease), border-color var(--dur) var(--ease)",
        cursor: interactive ? "pointer" : "default",
        ...base,
        ...(interactive && hover
          ? { boxShadow: variant === "field" ? "none" : "var(--shadow-md)",
              borderColor: variant === "field" ? "var(--gold-500)" : "var(--line-strong)" }
          : null),
        ...style,
      }}>{children}</div>
  );
}
