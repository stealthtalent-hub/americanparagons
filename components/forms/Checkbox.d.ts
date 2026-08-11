import * as React from "react";

/** Square 18px checkbox; checked state fills gold with an ink check. */
export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  checked?: boolean;
  /** @default "default" */
  tone?: "default" | "inverse";
}

export declare function Checkbox(props: CheckboxProps): JSX.Element;
