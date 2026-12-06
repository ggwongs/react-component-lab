import { useState, type ReactNode } from "react";
import { Button, type ButtonProps } from "./Button";
import styles from "./Button.demo.module.css";

type Variant = NonNullable<ButtonProps["variant"]>;
type Color = NonNullable<ButtonProps["color"]>;
type Size = NonNullable<ButtonProps["size"]>;

const VARIANTS: Variant[] = ["text", "outlined", "contained"];
const COLORS: Color[] = ["primary", "success", "warning", "danger"];
const SIZES: Size[] = ["sm", "md", "lg"];

const loadingTime = 2; // 로딩 시간 설정

export default function ButtonDemo() {
  return (
    <div className={styles.demo}>
      <Section
        title="Variant x Color"
        description="모양(variant)과 색(color)을 조합합니다."
      >
        {VARIANTS.map((v) => (
          <div key={v} className={styles.row}>
            <span className={styles.rowTitle}>{v}</span>
            {COLORS.map((c) => (
              <Button key={c} variant={v} color={c}>
                {c}
              </Button>
            ))}
          </div>
        ))}
      </Section>

      <Section
        title="Variant x Size"
        description="모양(variant)과 크기(size)를 조합합니다."
      >
        {VARIANTS.map((v) => (
          <div key={v} className={styles.row}>
            <span className={styles.rowTitle}>{v}</span>
            {SIZES.map((s) => (
              <Button key={s} variant={v} size={s}>
                {s}
              </Button>
            ))}
          </div>
        ))}
      </Section>

      <Section
        title="Loading"
        description={`클릭하면 ${loadingTime}초간 로딩됩니다.`}
      >
        <div className={styles.row}>
          {VARIANTS.map((v) => (
            <LoadingButton key={v} variant={v} />
          ))}
        </div>
      </Section>

      <Section title="Disabled" description="버튼이 비활성화 처리됩니다.">
        <div className={styles.row}>
          {VARIANTS.map((v) => (
            <Button key={v} variant={v} disabled>
              disabled
            </Button>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h2 className={styles.title}>{title}</h2>
      {description && <p className={styles.description}>{description}</p>}
      <div className={styles.children}>{children}</div>
    </div>
  );
}

function LoadingButton({ variant }: { variant: Variant }) {
  const [loading, setLoading] = useState(false);

  function handleClick() {
    setLoading(true);
    setTimeout(() => setLoading(false), loadingTime * 1000);
  }

  return (
    <Button variant={variant} loading={loading} onClick={handleClick}>
      loading
    </Button>
  );
}
