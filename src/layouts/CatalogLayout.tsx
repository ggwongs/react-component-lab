import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";
import { LEVEL_LABEL, registry, STATUS_LABEL, type Level } from "../registry";
import { useTheme, type Theme } from "../hooks/useTheme";
import styles from "./CatalogLayout.module.css";

const LEVELS: Level[] = [1, 2, 3];

const THEME_LABEL: Record<Theme, string> = {
  system: "시스템",
  light: "라이트",
  dark: "다크",
};

export default function CatalogLayout() {
  const { theme, cycleTheme } = useTheme();
  const [navOpen, setNavOpen] = useState(false);

  const done = registry.filter((item) => item.status === "done").length;

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={navOpen}
          aria-controls="catalog-nav"
          onClick={() => setNavOpen((open) => !open)}
        >
          <span aria-hidden="true">☰</span>
          <span className="visually-hidden">메뉴 열기</span>
        </button>
        <Link to="/" className={styles.logo}>
          React Component Lab
        </Link>
        <span className={styles.progress}>
          {done} / {registry.length} 완료
        </span>
        <button
          type="button"
          className={styles.themeButton}
          onClick={cycleTheme}
          aria-label={`테마 변경 (현재: ${THEME_LABEL[theme]})`}
        >
          테마: {THEME_LABEL[theme]}
        </button>
      </header>

      <nav
        id="catalog-nav"
        className={styles.sidebar}
        data-open={navOpen}
        aria-label="컴포넌트 목록"
      >
        {LEVELS.map((level) => (
          <section key={level} className={styles.group}>
            <h2 className={styles.groupTitle}>{LEVEL_LABEL[level]}</h2>
            <ul>
              {registry
                .filter((item) => item.level === level)
                .map((item) => (
                  <li key={item.id}>
                    <NavLink
                      to={`/components/${item.id}`}
                      className={({ isActive }) =>
                        isActive
                          ? `${styles.navLink} ${styles.active}`
                          : styles.navLink
                      }
                      onClick={() => setNavOpen(false)}
                    >
                      <span
                        className={styles.statusDot}
                        data-status={item.status}
                        title={STATUS_LABEL[item.status]}
                      />
                      <span className={styles.navName}>{item.name}</span>
                      {item.essential && (
                        <span className={styles.star} title="서비스 필수">
                          ★
                        </span>
                      )}
                    </NavLink>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </nav>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  );
}
