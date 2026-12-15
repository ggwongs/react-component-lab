/**
 * 참고용 구현 (Claude 버전) — 실제 프로젝트 코드는 src/components/Input 입니다.
 * 이 파일은 tsconfig include(src) 밖이라 빌드에 포함되지 않습니다.
 */
import { useId, type ComponentProps } from "react";
import { cx } from "../../../src/utils/cx";
import { Field, type FieldOwnProps } from "./Field";
import styles from "./Input.module.css";

export type InputSize = "sm" | "md" | "lg";

// 네이티브 size(number)와 이름이 겹치므로 Omit으로 빼고 다시 정의한다.
export interface InputProps
  extends Omit<ComponentProps<"input">, "size">, FieldOwnProps {
  size?: InputSize;
}

/**
 * useState가 없다. value / defaultValue / onChange / ref는 전부 rest로 흘러가므로
 * Controlled로 쓸지 Uncontrolled로 쓸지는 사용하는 쪽이 정한다.
 */
export function Input({
  type = "text",
  size = "md",
  id,
  label,
  message,
  error,
  className,
  ...rest
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const messageId = `${inputId}-msg`;

  return (
    <Field
      inputId={inputId}
      messageId={messageId}
      label={label}
      message={message}
      error={error}
    >
      <input
        {...rest}
        type={type}
        id={inputId}
        className={cx(styles.control, styles.input, className)}
        data-size={size}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || message ? messageId : undefined}
      />
    </Field>
  );
}
