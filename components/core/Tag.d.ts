import * as React from "react";

/** Pill-shaped filter or category chip. The only component permitted a full pill radius alongside Badge chips. */
export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  children?: React.ReactNode;
  /** Renders a × affordance and fires on click. */
  onRemove?: (e: React.MouseEvent) => void;
  /** Selected state — navy fill. @default false */
  active?: boolean;
}

export declare function Tag(props: TagProps): JSX.Element;
