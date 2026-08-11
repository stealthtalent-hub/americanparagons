import React from "react";

const SIZES = { sm: 32, md: 40, lg: 48 };

export function IconButton({ children, label, variant = "ghost", size = "md", disabled, style, ...rest }) {
  const [hover, setHover] = React.useState(false);
  const d = SIZES[size] || SIZES.md;
  const skin = {
    ghost: { background: "transparent", color: "var(--text-secondary)", border: "1px solid transparent",
      hover: { background: "var(--surface-gold-wash)", color: "var(--gold-700)" } },
    outline: { background: "var(--surface-raised)", color: "var(--text-primary)", border: "1px solid var(--line-hairline)",
      hover: { borderColor: "var(--gold-500)", color: "var(--gold-700)" } },
    solid: { background: "var(--navy-900)", color: "var(--cream-500)", border: "1px solid var(--navy-900)",
      hover: { background: "var(--navy-700)" } },
    inverse: { background: "transparent", color: "var(--cream-500)", border: "1px solid var(--line-on-dark)",
      hover: { borderColor: "var(--gold-500)", color: "var(--gold-400)" } },
  }[variant];

  return (
    <button
      {...rest}
      aria-label={label}
      title={label}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: d, height: d, display: "inline-flex", alignItems: "center", justifyContent: "center",
        borderRadius: "var(--r-md)", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.4 : 1,
        transition: "background var(--dur) var(--ease), color var(--dur) var(--ease), border-color var(--dur) var(--ease)",
        background: skin.background, color: skin.color, border: skin.border,
        ...(hover && !disabled ? skin.hover : null), ...style,
      }}
    >
      {children}
    </button>
  );
}
