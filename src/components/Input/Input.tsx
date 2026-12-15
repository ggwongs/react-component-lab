import { useId, type ComponentProps } from "react";
import { cx } from "../../utils/cx";
import styles from "./Input.module.css";

type CustomInput = Omit<ComponentProps<"input">, "size">;
type Size = "sm" | "md" | "lg";

export interface InputProps extends CustomInput {
  label?: string;
  size?: Size;
  message?: string;
  error?: string;
}

export function Input({
  type = "text",
  size = "md",
  id,
  label,
  message,
  error,
  disabled,
  className,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helpText = error || message;

  return (
    <div className={styles.inputWrap}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        {...rest}
        type={type}
        id={inputId}
        className={cx(styles.input, className)}
        data-size={size}
        aria-invalid={error ? true : undefined}
        aria-describedby={helpText ? `${inputId}-msg` : undefined}
        disabled={disabled}
      />

      {helpText && (
        <p id={`${inputId}-msg`} className={styles.message}>
          {helpText}
        </p>
      )}
    </div>
  );
}
