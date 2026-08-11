import * as React from "react";

/** Transient navy notice with a 3px accent edge. The one place a left-accent border is sanctioned. */
export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** @default "neutral" */
  tone?: "neutral" | "success" | "danger" | "gold";
  onDismiss?: () => void;
}

export declare function Toast(props: ToastProps): JSX.Element;
