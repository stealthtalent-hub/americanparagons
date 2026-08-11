import * as React from "react";

/** Centered modal on a navy scrim, with the gold top rule of a laureled card. */
export interface DialogProps {
  open?: boolean;
  title?: React.ReactNode;
  eyebrow?: React.ReactNode;
  children?: React.ReactNode;
  /** Action row, usually two Buttons. */
  footer?: React.ReactNode;
  onClose?: () => void;
  /** @default "520px" */
  width?: string;
}

export declare function Dialog(props: DialogProps): JSX.Element | null;
