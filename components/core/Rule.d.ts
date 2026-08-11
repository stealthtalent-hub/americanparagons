import * as React from "react";

/** The gilded section divider — 3px × 48px gold bar that opens most headings, plus hairline variants. */
export interface RuleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** @default "gold" */
  variant?: "gold" | "leaf" | "hairline" | "onDark";
  /** @default "48px" */
  width?: string;
  /** @default "left" */
  align?: "left" | "center";
}

export declare function Rule(props: RuleProps): JSX.Element;
