/**
 * 참고용 구현 (Claude 버전) — 실제 프로젝트 코드는 src/components/Input 입니다.
 *
 * Input과 Textarea가 똑같이 쓰는 "라벨 + 입력칸 + 메시지" 틀.
 * 내부용이므로 index.ts에서 내보내지 않는다.
 */
import type { ReactNode } from "react";
import styles from "./Input.module.css";

/** Input과 Textarea가 공통으로 받는 prop */
export interface FieldOwnProps {
  label?: string;
  /** 평소에 보여줄 도움말 */
  message?: string;
  /** 있으면 에러 상태가 되고, message 대신 표시된다 */
  error?: string;
}

interface FieldProps extends FieldOwnProps {
  /** 입력칸의 id (label의 htmlFor와 연결) */
  inputId: string;
  /** 메시지 <p>의 id (입력칸의 aria-describedby와 연결) */
  messageId: string;
  /** 오른쪽 아래에 표시할 것 (글자 수 등) */
  counter?: ReactNode;
  children: ReactNode;
}

export function Field({
  inputId,
  messageId,
  label,
  message,
  error,
  counter,
  children,
}: FieldProps) {
  // ??가 아니라 ||: error=""(에러 없음)일 때도 message가 보이도록
  const helpText = error || message;

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}

      {children}

      {(helpText || counter) && (
        <div className={styles.footer}>
          {helpText && (
            <p id={messageId} className={styles.message}>
              {helpText}
            </p>
          )}
          {counter && <span className={styles.counter}>{counter}</span>}
        </div>
      )}
    </div>
  );
}
