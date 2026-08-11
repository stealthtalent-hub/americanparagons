import React from "react";

export function Rule({ variant = "gold", width = "48px", align = "left", style, ...rest }) {
  const skin = {
    gold: { background: "var(--gold-500)", height: "3px", width },
    leaf: { background: "var(--gild)", height: "3px", width },
    hairline: { background: "var(--line-hairline)", height: "1px", width: width === "48px" ? "100%" : width },
    onDark: { background: "var(--line-on-dark)", height: "1px", width: width === "48px" ? "100%" : width },
  }[variant];
  return <div {...rest} role="separator" style={{
    borderRadius: "1px", marginLeft: align === "center" ? "auto" : undefined,
    marginRight: align === "center" ? "auto" : undefined, ...skin, ...style }} />;
}
