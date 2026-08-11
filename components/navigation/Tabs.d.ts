import * as React from "react";

/** Underlined tab bar; the active tab carries a 2px gold underline and tracked caps. */
export interface TabsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  items?: Array<string | { value: string; label: string }>;
  value?: string;
  onChange?: (value: string) => void;
  /** @default "default" */
  tone?: "default" | "inverse";
}

export declare function Tabs(props: TabsProps): JSX.Element;
