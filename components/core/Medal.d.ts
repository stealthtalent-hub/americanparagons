import * as React from "react";

/**
 * Gold / silver / bronze tier disc. The medal ramp is structural in this brand — use it for
 * ranking and tiering, not decoration.
 * @startingPoint section="Core" subtitle="Gold, silver and bronze tier discs" viewport="700x150"
 */
export interface MedalProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** @default "gold" */
  tier?: "gold" | "silver" | "bronze";
  /** @default "md" */
  size?: "sm" | "md" | "lg";
  /** Optional numeral inside the disc, e.g. 1. */
  value?: React.ReactNode;
  /** @default false */
  showLabel?: boolean;
}

export declare function Medal(props: MedalProps): JSX.Element;
