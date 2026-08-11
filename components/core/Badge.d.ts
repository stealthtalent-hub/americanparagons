import * as React from "react";

/** Small status/label mark. All-caps and tracked by default — the system's label voice. */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode;
  /** @default "neutral" */
  tone?: "gold" | "navy" | "neutral" | "success" | "danger" | "info";
  /** @default true */
  uppercase?: boolean;
}

export declare function Badge(props: BadgeProps): JSX.Element;
