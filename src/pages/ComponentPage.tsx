import { Suspense } from "react";
import { useParams } from "react-router";
import { findRegistryItem, LEVEL_LABEL, STATUS_LABEL } from "../registry";
import NotFound from "./NotFound";
import styles from "./ComponentPage.module.css";

export default function ComponentPage() {
  const { id } = useParams();
  const item = findRegistryItem(id);

  if (!item) return <NotFound />;

  const Demo = item.demo;

  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <p className={styles.meta}>
          {LEVEL_LABEL[item.level]}
          {item.essential && " · ⭐ 서비스 필수"}
        </p>
        <h1>{item.name}</h1>
        <p className={styles.description}>{item.description}</p>
        <span className={styles.status} data-status={item.status}>
          {STATUS_LABEL[item.status]}
        </span>
      </header>

      <section className={styles.demo} aria-label="데모">
        {Demo ? (
          <Suspense
            fallback={<p className={styles.placeholder}>데모 불러오는 중…</p>}
          >
            <Demo />
          </Suspense>
        ) : (
          <p className={styles.placeholder}>
            아직 구현 전이에요. <code>src/components/</code>에 컴포넌트와 데모를
            만들고 <code>registry.ts</code>의 <code>demo</code>에 연결하세요.
          </p>
        )}
      </section>
    </article>
  );
}
