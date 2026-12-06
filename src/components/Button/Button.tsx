import type { ComponentProps } from "react";
import styles from "./Button.module.css";
import { cx } from "../../utils/cx";

type Variant = "text" | "outlined" | "contained";
type Color = "primary" | "success" | "warning" | "danger";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
  color?: Color;
  size?: Size;
  loading?: boolean;
}

export function Button({
  type = "button",
  variant = "text",
  color = "primary",
  size = "md",
  loading = false,
  disabled,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      className={cx(styles.button, className)}
      data-variant={variant}
      data-color={color}
      data-size={size}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      <span className={styles.content}>{children}</span>
      {loading && <span className={styles.spinner} aria-hidden="true"></span>}
    </button>
  );
}
