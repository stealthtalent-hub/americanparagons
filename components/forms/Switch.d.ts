import * as React from "react";

/** Binary toggle. Gold track when on; the knob turns navy. No overshoot on the travel. */
export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
  checked?: boolean;
}

export declare function Switch(props: SwitchProps): JSX.Element;
