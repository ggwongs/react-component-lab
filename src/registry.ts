import { lazy, type ComponentType, type LazyExoticComponent } from "react";

export type Level = 1 | 2 | 3;
export type Status = "todo" | "wip" | "done";

export interface RegistryItem {
  /** URL에 쓰이는 식별자 (/components/:id) */
  id: string;
  name: string;
  description: string;
  level: Level;
  status: Status;
  /** 최종 서비스에서 필수로 쓰이는 컴포넌트 (기획서 ★) */
  essential?: boolean;
  /**
   * 데모 컴포넌트. 구현을 시작하면 lazy import로 연결한다.
   * 예) demo: lazy(() => import("./components/Button/Button.demo"))
   */
  demo?: LazyExoticComponent<ComponentType>;
}

export const LEVEL_LABEL: Record<Level, string> = {
  1: "Level 1 · 기본",
  2: "Level 2 · 상호작용",
  3: "Level 3 · 데이터",
};

export const STATUS_LABEL: Record<Status, string> = {
  todo: "예정",
  wip: "진행 중",
  done: "완료",
};

export const registry: RegistryItem[] = [
  // ---------- Level 1 ----------
  {
    id: "button",
    name: "Button",
    description: "variant/size, 로딩 상태, rest props 전달",
    level: 1,
    status: "done",
    essential: true,
    demo: lazy(() => import("./components/Button/Button.demo")),
  },
  {
    id: "input",
    name: "Input / Textarea",
    description: "Controlled vs Uncontrolled, ref 전달",
    level: 1,
    status: "done",
    essential: true,
    demo: lazy(() => import("./components/Input/Input.demo")),
  },
  {
    id: "checkbox",
    name: "Checkbox / Radio / Switch",
    description: "네이티브 input 래핑, 접근성 라벨",
    level: 1,
    status: "todo",
    essential: true,
  },
  {
    id: "badge",
    name: "Badge / Tag",
    description: "단순 표현 컴포넌트",
    level: 1,
    status: "todo",
  },
  {
    id: "spinner",
    name: "Spinner / Skeleton",
    description: "로딩 UI",
    level: 1,
    status: "todo",
    essential: true,
  },
  {
    id: "card",
    name: "Card",
    description: "children 합성",
    level: 1,
    status: "todo",
  },

  // ---------- Level 2 ----------
  {
    id: "select",
    name: "Select / Dropdown",
    description: "키보드 내비게이션, 외부 클릭 닫기",
    level: 2,
    status: "todo",
    essential: true,
  },
  {
    id: "modal",
    name: "Modal / Dialog",
    description: "Portal, 포커스 트랩, ESC 닫기",
    level: 2,
    status: "todo",
    essential: true,
  },
  {
    id: "tooltip",
    name: "Tooltip / Popover",
    description: "위치 계산, Portal",
    level: 2,
    status: "todo",
    essential: true,
  },
  {
    id: "tabs",
    name: "Tabs",
    description: "Compound Component",
    level: 2,
    status: "todo",
    essential: true,
  },
  {
    id: "accordion",
    name: "Accordion",
    description: "Compound Component, 열림 상태 관리",
    level: 2,
    status: "todo",
  },
  {
    id: "toast",
    name: "Toast",
    description: "Context + 전역 큐, 자동 사라짐",
    level: 2,
    status: "todo",
    essential: true,
  },
  {
    id: "pagination",
    name: "Pagination",
    description: "계산 로직 커스텀 훅 분리",
    level: 2,
    status: "todo",
    essential: true,
  },

  // ---------- Level 3 ----------
  {
    id: "table",
    name: "Table",
    description: "정렬, 컬럼 정의 제네릭 타입",
    level: 3,
    status: "todo",
    essential: true,
  },
  {
    id: "virtual-list",
    name: "VirtualList / VirtualTable",
    description: "가상 스크롤 직접 구현 (10만+ 행)",
    level: 3,
    status: "todo",
    essential: true,
  },
  {
    id: "search-input",
    name: "SearchInput",
    description: "디바운스, useDeferredValue",
    level: 3,
    status: "todo",
    essential: true,
  },
  {
    id: "filter-panel",
    name: "FilterPanel",
    description: "복합 필터 상태 useReducer",
    level: 3,
    status: "todo",
    essential: true,
  },
  {
    id: "date-range-picker",
    name: "DateRangePicker",
    description: "날짜 계산, 복합 상태",
    level: 3,
    status: "todo",
    essential: true,
  },
  {
    id: "file-upload",
    name: "FileUpload",
    description: "드래그앤드롭, File API",
    level: 3,
    status: "todo",
    essential: true,
  },
  {
    id: "chart",
    name: "Chart (Bar / Line / Pie)",
    description: "SVG 좌표 계산, 스케일, 축",
    level: 3,
    status: "todo",
    essential: true,
  },
  {
    id: "canvas-chart",
    name: "Canvas Chart",
    description: "Canvas 렌더링, 다운샘플링",
    level: 3,
    status: "todo",
    essential: true,
  },
];

export function findRegistryItem(id: string | undefined) {
  return registry.find((item) => item.id === id);
}
