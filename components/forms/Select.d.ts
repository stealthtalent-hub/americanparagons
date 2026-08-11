import * as React from "react";

/** Native select with brand chrome. Options accept strings or {value,label}. */
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  options?: Array<string | { value: string; label: string }>;
  /** @default "default" */
  tone?: "default" | "inverse";
}

export declare function Select(props: SelectProps): JSX.Element;
