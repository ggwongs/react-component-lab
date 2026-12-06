/**
 * 참고용 구현 (Claude 버전) — 실제 프로젝트 코드는 src/components/Button 입니다.
 * 이 파일은 tsconfig include(src) 밖이라 빌드에 포함되지 않습니다.
 */
import type { ComponentProps, ReactNode } from "react";
import styles from "./Button.module.css";

export type ButtonVariant = "text" | "outlined" | "contained";
export type ButtonColor = "primary" | "success" | "warning" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: ButtonVariant;
  color?: ButtonColor;
  size?: ButtonSize;
  loading?: boolean;
  /** 부모 너비를 꽉 채움 */
  fullWidth?: boolean;
  /** 글자 앞/뒤 아이콘 */
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

/** falsy 값을 걸러 클래스 이름을 합친다. (실제 프로젝트라면 src/utils/cx.ts로 분리) */
function cx(...names: Array<string | false | null | undefined>) {
  return names.filter(Boolean).join(" ");
}

export function Button({
  type = "button",
  variant = "text",
  color = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  startIcon,
  endIcon,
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
      // 클래스 대신 data-* 속성으로 상태를 표현 → CSS에서 [data-variant="text"]로 선택
      data-variant={variant}
      data-color={color}
      data-size={size}
      data-full-width={fullWidth || undefined}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
    >
      <span className={styles.content}>
        {startIcon && <span className={styles.icon} aria-hidden="true">{startIcon}</span>}
        {children}
        {endIcon && <span className={styles.icon} aria-hidden="true">{endIcon}</span>}
      </span>
      {loading && <span className={styles.spinner} aria-hidden="true" />}
    </button>
  );
}
