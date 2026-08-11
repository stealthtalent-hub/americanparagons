import * as React from "react";

/**
 * Surface container. `paper` is the workhorse, `field` inverts to navy, `laureled` adds the
 * 3px gold top rule and is reserved for honored or ranked content.
 * @startingPoint section="Core" subtitle="Paper, field, laureled and quiet surfaces" viewport="700x260"
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  /** @default "paper" */
  variant?: "paper" | "field" | "laureled" | "quiet";
  /** Adds pointer + hover raise. @default false */
  interactive?: boolean;
  /** @default "24px" */
  padding?: string;
}

export declare function Card(props: CardProps): JSX.Element;
