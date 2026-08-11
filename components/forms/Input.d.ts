import * as React from "react";

/** Single-line text field with an all-caps tracked label above and gold focus ring. */
export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  /** Replaces hint and turns the field red. */
  error?: React.ReactNode;
  prefix?: React.ReactNode;
  suffix?: React.ReactNode;
  /** Use "inverse" on navy fields. @default "default" */
  tone?: "default" | "inverse";
}

export declare function Input(props: InputProps): JSX.Element;
