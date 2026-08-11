import * as React from "react";

/** Square icon-only control. `label` is required — it becomes the accessible name. */
export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  /** Accessible name, required. */
  label: string;
  /** @default "ghost" */
  variant?: "ghost" | "outline" | "solid" | "inverse";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
}

export declare function IconButton(props: IconButtonProps): JSX.Element;
