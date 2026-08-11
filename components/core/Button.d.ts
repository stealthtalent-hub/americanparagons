import * as React from "react";

/**
 * Primary action control. Gold is the affirmative action; navy is the dark-field
 * equivalent; outline and ghost are secondary. Never more than one gold button per view.
 * @startingPoint section="Core" subtitle="Gold, navy, outline, ghost and inverse actions" viewport="700x180"
 */
export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  /** @default "primary" */
  variant?: "primary" | "navy" | "outline" | "ghost" | "inverse";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  fullWidth?: boolean;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  /** Render as another element, e.g. "a". @default "button" */
  as?: "button" | "a";
}

export declare function Button(props: ButtonProps): JSX.Element;
