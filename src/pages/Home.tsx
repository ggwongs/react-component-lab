import { Link } from "react-router";
import { LEVEL_LABEL, registry, STATUS_LABEL, type Level } from "../registry";
import styles from "./Home.module.css";

const LEVELS: Level[] = [1, 2, 3];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.intro}>
        <h1>React Component Lab</h1>
        <p>
          공통 컴포넌트를 하나씩 직접 만들고, 마지막엔 이 컴포넌트들로 대용량 데이터 시각화 서비스를
          완성하는 학습 프로젝트입니다.
        </p>
      </header>

      {LEVELS.map((level) => {
        const items = registry.filter((item) => item.level === level);
        const done = items.filter((item) => item.status === "done").length;
        return (
          <section key={level} className={styles.section}>
            <div className={styles.sectionHead}>
              <h2>{LEVEL_LABEL[level]}</h2>
              <span className={styles.count}>
                {done} / {items.length}
              </span>
            </div>
            <ul className={styles.grid}>
              {items.map((item) => (
                <li key={item.id}>
                  <Link to={`/components/${item.id}`} className={styles.card}>
                    <div className={styles.cardHead}>
                      <span className={styles.cardName}>{item.name}</span>
                      <span className={styles.status} data-status={item.status}>
                        {STATUS_LABEL[item.status]}
                      </span>
                    </div>
                    <p className={styles.cardDesc}>{item.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
