/**
 * 참고용 구현 (Claude 버전) — 실제 프로젝트 코드는 src/components/Input 입니다.
 */
import { useId, useState, type ChangeEvent, type ComponentProps } from "react";
import { cx } from "../../../src/utils/cx";
import { Field, type FieldOwnProps } from "./Field";
import styles from "./Input.module.css";

// textarea에는 네이티브 size가 없어서 Omit이 필요 없다.
export interface TextareaProps
  extends ComponentProps<"textarea">,
    FieldOwnProps {
  /** 글자 수 표시. maxLength가 있으면 "5 / 200"처럼 함께 보여준다 */
  showCount?: boolean;
}

export function Textarea({
  id,
  label,
  message,
  error,
  showCount = false,
  rows = 4,
  maxLength,
  value,
  defaultValue,
  onChange,
  className,
  ...rest
}: TextareaProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const messageId = `${inputId}-msg`;

  // 글자 수
  // - Controlled: 부모가 준 value에서 바로 계산한다. (state로 복사하지 않는다)
  // - Uncontrolled: 값은 DOM이 기억하므로, 표시용 "길이"만 state로 둔다.
  // 한계: Uncontrolled에서 form.reset()을 하면 onChange가 안 불려 길이가 갱신되지 않는다.
  const [innerLength, setInnerLength] = useState(
    () => String(defaultValue ?? "").length,
  );
  const length = value !== undefined ? String(value).length : innerLength;

  function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
    setInnerLength(e.target.value.length);
    onChange?.(e); // 사용하는 쪽의 onChange도 반드시 불러준다
  }

  const counter = maxLength === undefined ? `${length}` : `${length} / ${maxLength}`;

  return (
    <Field
      inputId={inputId}
      messageId={messageId}
      label={label}
      message={message}
      error={error}
      counter={showCount ? counter : undefined}
    >
      <textarea
        {...rest}
        id={inputId}
        rows={rows}
        maxLength={maxLength}
        value={value}
        defaultValue={defaultValue}
        onChange={handleChange}
        className={cx(styles.control, styles.textarea, className)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error || message ? messageId : undefined}
      />
    </Field>
  );
}
