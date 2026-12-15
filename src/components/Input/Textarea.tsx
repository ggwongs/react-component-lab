import { useState, useId, type ChangeEvent, type ComponentProps } from "react";
import { cx } from "../../utils/cx";
import styles from "./Input.module.css";

export interface TextareaProps extends ComponentProps<"textarea"> {
  label?: string;
  message?: string;
  error?: string;
  showCount?: boolean;
}

export function Textarea({
  id,
  label,
  message,
  error,
  defaultValue,
  value,
  onChange,
  showCount = false,
  maxLength,
  disabled,
  className,
  ...rest
}: TextareaProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const helpText = error || message;

  const [text, setText] = useState(defaultValue ?? "");
  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setText(e.target.value);
    if (onChange) onChange(e);
  }

  const length = String(value ?? text).length;
  const counter = maxLength === undefined ? length : `${length} / ${maxLength}`;

  return (
    <div className={styles.inputWrap}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        {...rest}
        id={inputId}
        className={cx(styles.input, styles.textarea, className)}
        defaultValue={defaultValue}
        value={value}
        onChange={handleChange}
        maxLength={maxLength}
        aria-invalid={error ? true : undefined}
        aria-describedby={helpText ? `${inputId}-msg` : undefined}
        disabled={disabled}
      ></textarea>
      {(helpText || showCount) && (
        <div className={styles.footer}>
          {helpText && (
            <p id={`${inputId}-msg`} className={styles.message}>
              {helpText}
            </p>
          )}
          {showCount && <span className={styles.counter}>{counter}</span>}
        </div>
      )}
    </div>
  );
}
