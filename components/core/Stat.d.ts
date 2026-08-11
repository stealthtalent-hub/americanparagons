import * as React from "react";

/** Display figure with an all-caps gold label. Numerals in Cinzel, tabular. */
export interface StatProps extends React.HTMLAttributes<HTMLDivElement> {
  value: React.ReactNode;
  label: React.ReactNode;
  sublabel?: React.ReactNode;
  /** @default "default" */
  tone?: "default" | "inverse" | "gold";
  /** @default "left" */
  align?: "left" | "center";
}

export declare function Stat(props: StatProps): JSX.Element;
