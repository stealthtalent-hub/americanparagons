import React from "react";

const SIZES = {
  sm: { padding: "8px 16px", fontSize: "13px", minHeight: "34px" },
  md: { padding: "11px 22px", fontSize: "15px", minHeight: "44px" },
  lg: { padding: "15px 30px", fontSize: "16px", minHeight: "52px" },
};

const VARIANTS = {
  primary: {
    background: "var(--gold-500)",
    color: "var(--ink-900)",
    border: "1px solid var(--gold-500)",
    hover: { background: "var(--gold-600)", borderColor: "var(--gold-600)" },
  },
  navy: {
    background: "var(--navy-900)",
    color: "var(--cream-500)",
    border: "1px solid var(--navy-900)",
    hover: { background: "var(--navy-700)", borderColor: "var(--navy-700)" },
  },
  outline: {
    background: "transparent",
    color: "var(--text-primary)",
    border: "1px solid var(--line-strong)",
    hover: { borderColor: "var(--gold-500)", color: "var(--gold-700)" },
  },
  ghost: {
    background: "transparent",
    color: "var(--text-secondary)",
    border: "1px solid transparent",
    hover: { color: "var(--gold-700)", background: "var(--surface-gold-wash)" },
  },
  inverse: {
    background: "transparent",
    color: "var(--cream-500)",
    border: "1px solid var(--line-on-dark-strong)",
    hover: { borderColor: "var(--gold-500)", color: "var(--gold-400)" },
  },
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  iconLeft,
  iconRight,
  as = "button",
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const v = VARIANTS[variant] || VARIANTS.primary;
  const s = SIZES[size] || SIZES.md;
  const Tag = as;

  return (
    <Tag
      {...rest}
      disabled={Tag === "button" ? disabled : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      style={{
        display: fullWidth ? "flex" : "inline-flex",
        width: fullWidth ? "100%" : undefined,
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
        fontFamily: "var(--font-sans)",
        fontWeight: 500,
        letterSpacing: "0.02em",
        lineHeight: 1,
        borderRadius: "var(--r-md)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.4 : 1,
        textDecoration: "none",
        transition: "background var(--dur) var(--ease), color var(--dur) var(--ease), border-color var(--dur) var(--ease), transform var(--dur-fast) var(--ease)",
        transform: press && !disabled ? "translateY(1px)" : "none",
        ...s,
        background: v.background,
        color: v.color,
        border: v.border,
        ...(hover && !disabled ? v.hover : null),
        ...style,
      }}
    >
      {iconLeft}
      {children}
      {iconRight}
    </Tag>
  );
}
