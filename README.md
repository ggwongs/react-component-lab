# React Component Lab

공통 컴포넌트를 외부 UI 라이브러리 없이 하나씩 직접 만들어 보는 React 학습 프로젝트입니다.
최종 목표는 이 컴포넌트들로 **대용량 데이터 탐색·시각화 대시보드**를 완성하는 것입니다.

만든 컴포넌트는 카탈로그 앱에서 데모로 확인할 수 있습니다. 라이트/다크 테마를 지원합니다.

## 시작하기

Node.js 22.22 이상(22.x) 또는 24 이상이 필요합니다.

```bash
git clone https://github.com/ggwongs/react-component-lab.git
cd react-component-lab
npm install
npm run dev
```

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 타입 검사 후 `dist/`에 프로덕션 빌드 |
| `npm run preview` | 빌드 결과를 로컬에서 확인 |
| `npm run lint` | ESLint 검사 |

## 기술 스택

- React 19, TypeScript, Vite
- React Router
- CSS Modules + CSS 변수(디자인 토큰)
- Vercel 배포

## 진행 상황

| 단계 | 컴포넌트 | 완료 |
| --- | --- | --- |
| Level 1 · 기본 | **Button**, **Input / Textarea**, Checkbox / Radio / Switch, Badge / Tag, Spinner / Skeleton, Card | 2 / 6 |
| Level 2 · 상호작용 | Select, Modal, Tooltip, Tabs, Accordion, Toast, Pagination | 0 / 7 |
| Level 3 · 데이터 | Table, VirtualList, SearchInput, FilterPanel, DateRangePicker, FileUpload, Chart, Canvas Chart | 0 / 8 |

굵은 글씨가 완료한 컴포넌트입니다. 최신 상태는 [`src/registry.ts`](src/registry.ts)에서 관리합니다.

## 사용 예

네이티브 요소의 속성을 그대로 받고, `ref`도 일반 prop으로 전달합니다.

```tsx
import { Button } from "./components/Button";
import { Input, Textarea } from "./components/Input";

<Button variant="contained" color="primary" loading={isSaving}>
  저장
</Button>

<Input label="이메일" type="email" error="이메일 형식이 아니에요" />

<Textarea label="소개" maxLength={200} showCount />
```

## 프로젝트 구조

```
src/
├─ components/    # 공통 컴포넌트 (컴포넌트별 폴더에 구현·스타일·데모)
├─ hooks/         # 공통 커스텀 훅
├─ layouts/       # 카탈로그 레이아웃
├─ pages/         # 카탈로그 페이지
├─ styles/        # 디자인 토큰, 전역 스타일
├─ utils/         # 유틸 함수
├─ service/       # 최종 서비스 (예정)
├─ workers/       # Web Worker (예정)
├─ registry.ts    # 컴포넌트 목록
└─ routes.ts      # 라우트 정의
docs/
├─ PLANNING.md    # 기획서
├─ notes/         # 학습 노트
└─ reference/     # 참고용 구현
```

## 컴포넌트 추가하기

1. `src/components/<이름>/`에 구현(`.tsx`), 스타일(`.module.css`), 데모(`.demo.tsx`), `index.ts`를 만듭니다.
2. `src/registry.ts`의 해당 항목에 `demo`를 연결하고 `status`를 바꿉니다. 그러면 카탈로그에 데모가 표시됩니다.
3. 배운 점과 막혔던 점을 `docs/notes/<이름>.md`에 남깁니다.

색·간격·폰트 같은 스타일 값은 [`tokens.css`](src/styles/tokens.css)의 변수만 사용합니다. 자세한 컨벤션과 완료 기준은 [기획서](docs/PLANNING.md)에 있습니다.

## 문서

- [기획서](docs/PLANNING.md): 학습 목표, 로드맵, 컨벤션, 최종 서비스 구상
- 학습 노트: [Button](docs/notes/Button.md) · [Input / Textarea](docs/notes/Input.md) · [배포](docs/notes/Deploy.md)
