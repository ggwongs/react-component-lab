# React Component Lab 기획서

> 작성일: 2026-12-03 · 상태: 초안

## 1. 개요

| 항목 | 내용 |
| --- | --- |
| 프로젝트명 | React Component Lab |
| 목적 | React 학습 — 컴포넌트 설계, 상태 관리, 성능 최적화를 직접 구현하며 익힌다 |
| 목표 | ① 재사용 가능한 공통 컴포넌트 라이브러리 구축 → ② 이를 활용해 **대용량 데이터 처리·시각화 서비스** 1개 완성 |
| 형태 | 개인 학습 프로젝트 (단일 레포) |

### 학습 목표

- **컴포넌트 설계**: Props/타입 설계, 합성(Composition), Compound Component, `forwardRef`·`ref` prop, Controlled/Uncontrolled 패턴
- **상태 관리**: `useState` / `useReducer` / Context, 커스텀 훅 분리, URL 상태(검색 파라미터)
- **성능**: `useMemo`·`useCallback`·`memo`, `useTransition`·`useDeferredValue`, 가상 스크롤, Web Worker
- **접근성**: 키보드 내비게이션, ARIA 속성, 포커스 관리
- **도구**: TypeScript, React Router, CSS Modules, (선택) 테스트

## 2. 기술 스택

| 구분 | 선택 | 비고 |
| --- | --- | --- |
| 빌드 | Vite | 이미 세팅됨 |
| 언어 | TypeScript | |
| UI | React 19 | |
| 라우팅 | React Router | 컴포넌트 카탈로그 + 서비스 페이지 |
| 스타일 | CSS Modules + CSS 변수(디자인 토큰) | 외부 UI 라이브러리 없이 직접 구현 |
| 차트 | 1차: SVG 직접 구현 / 대용량: Canvas | 학습 목적상 직접 구현 우선, 막히면 라이브러리 검토 |
| 데이터 처리 | Web Worker | 파싱·집계를 메인 스레드에서 분리 |
| 테스트(선택) | Vitest + Testing Library | Phase 2 이후 도입 검토 |

## 3. 프로젝트 구조

```
src/
├─ components/          # 공통 컴포넌트
│  └─ Button/
│     ├─ Button.tsx
│     ├─ Button.module.css
│     ├─ Button.demo.tsx  # 카탈로그 데모
│     └─ index.ts
├─ hooks/               # 공통 커스텀 훅
├─ styles/              # 디자인 토큰(tokens.css), reset
├─ pages/               # 카탈로그 페이지
├─ service/             # 최종 서비스 (feature 단위)
├─ workers/             # Web Worker
├─ registry.ts          # 컴포넌트 목록(이름·설명·경로·데모)
└─ routes.ts
```

- `registry.ts`에 컴포넌트를 등록하면 카탈로그(사이드바 + 데모 페이지)에 자동 노출되도록 구성한다.
- 컴포넌트 1개 = 폴더 1개. 각 폴더는 구현 · 스타일 · 데모를 함께 가진다.

## 4. 공통 컴포넌트 목록

난이도 순으로 진행한다. ★ 표시는 최종 서비스에서 반드시 사용하는 컴포넌트.

### Level 1 — 기본 (Props, variant, 스타일 토큰)

| 컴포넌트 | 학습 포인트 |
| --- | --- |
| Button ★ | variant/size, 로딩 상태, `...rest` props 전달 |
| Input / Textarea ★ | Controlled vs Uncontrolled, `ref` 전달 |
| Checkbox / Radio / Switch ★ | 네이티브 input 래핑, 접근성 라벨 |
| Badge / Tag | 단순 표현 컴포넌트 |
| Spinner / Skeleton ★ | 로딩 UI |
| Card | children 합성 |

### Level 2 — 상호작용 (상태, 이벤트, 포커스)

| 컴포넌트 | 학습 포인트 |
| --- | --- |
| Select / Dropdown ★ | 키보드 내비게이션, 외부 클릭 닫기 |
| Modal / Dialog ★ | Portal, 포커스 트랩, ESC 닫기 |
| Tooltip / Popover ★ | 위치 계산, Portal |
| Tabs ★ | Compound Component (`<Tabs.List>`, `<Tabs.Panel>`) |
| Accordion | Compound Component, 열림 상태 관리 |
| Toast ★ | Context + 전역 큐, 자동 사라짐 |
| Pagination ★ | 계산 로직 커스텀 훅 분리 |

### Level 3 — 데이터 (대용량·성능)

| 컴포넌트 | 학습 포인트 |
| --- | --- |
| Table ★ | 정렬, 컬럼 정의 제네릭 타입 |
| VirtualList / VirtualTable ★ | 가상 스크롤 직접 구현 (10만+ 행) |
| SearchInput ★ | 디바운스, `useDeferredValue` |
| FilterPanel ★ | 복합 필터 상태 `useReducer` |
| DateRangePicker ★ | 날짜 계산, 복합 상태 |
| FileUpload (Dropzone) ★ | 드래그앤드롭, File API |
| Chart 기본형 (Bar / Line / Pie) ★ | SVG 좌표 계산, 스케일, 축 |
| Chart 대용량형 (Canvas Line/Scatter) ★ | Canvas 렌더링, 다운샘플링 |

### 공통 훅

`useDebounce`, `useClickOutside`, `useDisclosure`, `useMediaQuery`, `useLocalStorage`, `useWorker`, `useVirtual`

## 5. 최종 서비스: 대용량 데이터 탐색·시각화 대시보드 (가칭 *DataLens*)

### 컨셉

수십만 행 규모의 CSV(또는 공공데이터)를 불러와 **브라우저 안에서** 필터링·집계하고, 표와 차트로 탐색하는 대시보드.
공통 컴포넌트를 골고루 쓰면서, 대용량 데이터에서 React 성능 이슈를 직접 겪고 해결하는 것이 핵심 학습 포인트다.

### 데이터 후보

| 후보 | 규모 | 비고 |
| --- | --- | --- |
| 공공데이터포털 CSV (예: 아파트 실거래가, 대중교통 이용량) | 수십만~수백만 행 | 실제 데이터라 동기 부여 좋음 |
| 직접 생성한 더미 데이터 (스크립트로 100만 행) | 자유 조절 | 성능 테스트용으로 병행 |

> 결정 필요: 메인 데이터셋 1개 선정 (부록 참고)

### 주요 기능

| # | 기능 | 사용 컴포넌트 | 학습 포인트 |
| --- | --- | --- | --- |
| F1 | 데이터 불러오기 (파일 업로드 / 샘플 선택) | FileUpload, Select, Spinner, Toast | File API, Web Worker 파싱, 진행률 표시 |
| F2 | 데이터 테이블 | VirtualTable, Pagination, Skeleton | 10만+ 행 가상 스크롤, 컬럼 정렬 |
| F3 | 검색·필터 | SearchInput, FilterPanel, DateRangePicker, Checkbox | 디바운스, `useTransition`, URL 쿼리 동기화 |
| F4 | 요약 지표 카드 | Card, Badge | 집계 결과 메모이제이션 |
| F5 | 차트 대시보드 | Chart(Bar/Line/Pie/Canvas), Tabs, Tooltip | 집계 → 시각화, 다운샘플링 |
| F6 | 상세 보기 | Modal, Tabs | 행 클릭 시 상세 정보 |
| F7 | 설정 (컬럼 표시, 테마) | Switch, Popover, Accordion | Context, localStorage 영속화 |
| F8 | 내보내기 | Button, Toast | 필터 결과 CSV 다운로드 |

### 화면 구성

```
┌─────────────────────────────────────────────────────┐
│ Header: 로고 · 데이터셋 선택 · 업로드 · 설정          │
├──────────────┬──────────────────────────────────────┤
│ FilterPanel  │ 요약 카드 (총 건수 · 평균 · 최대 ...)   │
│ - 검색        ├──────────────────────────────────────┤
│ - 기간        │ Tabs: [차트] [테이블]                  │
│ - 카테고리    │   차트 그리드 / VirtualTable           │
│              │                                      │
└──────────────┴──────────────────────────────────────┘
```

### 성능 목표 (측정 기준)

| 항목 | 목표 |
| --- | --- |
| 데이터 규모 | 100,000행 이상에서 정상 동작 (도전: 1,000,000행) |
| 파싱 중 UI | 메인 스레드 멈춤 없음 (Worker 처리, 진행률 표시) |
| 필터 변경 → 화면 반영 | 체감 지연 200ms 이하 |
| 테이블 스크롤 | 60fps 유지 (DOM에는 보이는 행만 렌더) |

> 각 최적화는 **적용 전/후를 React DevTools Profiler로 측정해 기록**한다. (학습 기록이 이 프로젝트의 핵심 산출물)

## 6. 개발 단계 (로드맵)

| Phase | 내용 | 산출물 | 예상 기간 |
| --- | --- | --- | --- |
| 0 | 환경 정리: 폴더 구조, 디자인 토큰, 카탈로그 레이아웃 + `registry` 연동 | 카탈로그 뼈대 | 1주 |
| 1 | Level 1 컴포넌트 | 기본 컴포넌트 6종 + 데모 | 2주 |
| 2 | Level 2 컴포넌트 + 공통 훅 | 상호작용 컴포넌트 7종 | 3주 |
| 3 | Level 3 컴포넌트 (Table, Virtual, Chart 등) | 데이터 컴포넌트 8종 | 3~4주 |
| 4 | 서비스 MVP: F1~F3 (불러오기·테이블·필터) | 동작하는 데이터 탐색기 | 2주 |
| 5 | 서비스 확장: F4~F8 (지표·차트·상세·설정·내보내기) | 대시보드 완성 | 2~3주 |
| 6 | 성능 측정·개선, 회고 문서 | 성능 리포트, 회고 | 1주 |

> 기간은 주당 학습 시간에 따라 조정한다.

## 7. 컨벤션

- 컴포넌트는 함수형 + named export, Props 타입은 `ComponentNameProps`로 명명
- 네이티브 요소를 감싸는 컴포넌트는 해당 요소의 속성을 모두 받도록 확장 (`ComponentProps<'button'>` 등)
- 스타일 값(색, 간격, 폰트, 그림자)은 `styles/tokens.css`의 CSS 변수만 사용
- 스타일 선택 기준 (CSS Modules):
  | 표현할 것 | 방법 | 예 |
  | --- | --- | --- |
  | 요소의 정체 | 클래스 | `.button`, `.label`, `.spinner` |
  | 옵션 (prop 값) | `data-*` 속성 | `data-variant="contained"`, `data-size="md"` |
  | 의미 있는 상태 | `aria-*` 속성 | `aria-busy`, `aria-expanded`, `aria-selected`, `aria-invalid` |

  CSS에서는 `.button[data-variant="contained"]`, `.button[aria-busy="true"]`처럼 속성 선택자로 스타일을 준다. `styles[prop]`로 클래스를 고르는 방식은 쓰지 않는다.
- 컴포넌트마다 데모에 **모든 variant·상태(disabled, loading, error)** 를 보여준다
- 커밋 메시지: `feat(Button): ...`, `fix(Modal): ...` 형식

## 8. 완료 기준 (Definition of Done)

컴포넌트 1개가 "완료"되려면:

- [ ] 타입이 정의된 Props와 기본값
- [ ] 카탈로그 데모 페이지에 등록
- [ ] 키보드만으로 조작 가능 (해당되는 경우)
- [ ] 다크 모드에서 깨지지 않음
- [ ] 배운 점 / 막혔던 점 1~3줄 기록 (`docs/notes/`)

## 9. 리스크 및 대응

| 리스크 | 대응 |
| --- | --- |
| 공통 컴포넌트 단계가 길어져 서비스까지 못 감 | Level 3에서 서비스에 꼭 필요한 ★ 컴포넌트 우선, 나머지는 서비스 진행 중 필요할 때 구현 |
| 차트 직접 구현 난이도가 높음 | Bar 차트 1종만 직접 구현 후, 나머지는 라이브러리(Recharts/ECharts) 도입 허용 |
| 대용량 데이터로 브라우저 메모리 초과 | 필요한 컬럼만 파싱, 숫자는 TypedArray 사용, 행 수 상한 설정 |

## 부록 — 결정이 필요한 항목

- [ ] 메인 데이터셋 선정 (공공데이터 중 어떤 것?)
- [ ] 차트: 전부 직접 구현 vs 일부 라이브러리
- [ ] 테스트 도입 시점 (Phase 2 vs 생략)
- [ ] 배포 여부 (GitHub Pages / Vercel)
