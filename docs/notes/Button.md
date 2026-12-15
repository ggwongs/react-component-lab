# Button

> Level 1 · 2026-12-03 ~ 2026-12-06

## 한 줄 요약

네이티브 `<button>`을 감싸서 **모든 기본 속성을 그대로 받으면서** variant · color · size · loading만 얹은 컴포넌트.

## 배운 점

### Props 설계

- `ComponentProps<"button">`은 "`<button>`이 받을 수 있는 모든 속성의 타입"이다. `children`의 타입이 아니라 **`extends`로 확장**해서 쓴다.

```typescript
// ❌ children을 "버튼 속성 묶음"으로 선언 → <Button>글자</Button>에서 타입 에러
interface ButtonProps {
  children: ComponentProps<"button">;
}

// ✅ <button>의 모든 속성을 받고, 내 prop만 추가
interface ButtonProps extends ComponentProps<"button"> {
  variant?: Variant;
}
```

- 내가 처리할 prop은 구조 분해로 꺼내고, 나머지는 `...rest`로 `<button>`에 그대로 넘긴다. → `onClick`, `aria-*`, `ref`를 따로 정의할 필요가 없다.
- JSX 속성은 **뒤에 쓴 것이 이긴다.**
  - `{...rest}`는 맨 앞에 둔다. → 뒤에 쓴 `className`, `aria-busy`를 사용하는 쪽이 덮어쓰지 못한다.
  - 기본값만 주고 싶은 것(`type = "button"`)은 구조 분해 기본값으로.
  - `className`은 덮어쓰지 말고 **합친다** (`cx(styles.button, className)`). 다른 컴포넌트에서도 쓰므로 `cx`는 `src/utils`로 분리했다.
- 폴더마다 `index.ts`(`export * from "./Button"`)를 둬서 **바깥에 공개할 입구**를 만든다. import 경로가 짧아지고, 데모·CSS 같은 내부 파일은 숨겨진다. (`export *`는 named export만 전달하므로 `Button.tsx`의 `export`는 그대로 둔다.)
- `<button>`의 기본 `type`은 `submit`이다. 폼 안에서 의도치 않게 제출되지 않도록 `"button"`을 기본값으로.

### 스타일

- 스타일 선택 기준

  | 표현할 것                                             | 방법     | 예                                |
  | ----------------------------------------------------- | -------- | --------------------------------- |
  | 요소의 정체 (버튼인지, 라벨인지, 스피너인지)          | 클래스   | `.button`, `.content`, `.spinner` |
  | 옵션 (어떤 variant인지, 어떤 size인지)                | `data-*` | `data-variant="contained"`        |
  | 의미 있는 상태 (로딩 중, 펼쳐짐, 선택됨, 잘못된 입력) | `aria-*` | `aria-busy`, `aria-expanded`      |

  처음엔 `styles[variant]`처럼 클래스로 옵션을 골랐는데, 값이 어긋나면 조용히 `undefined` 클래스가 됐다. 그래서 옵션은 **`data-*`** 로 바꿨다. 개발자 도구에서 값이 그대로 보이고, `aria-*`와 같은 속성 선택자로 스타일 방식이 통일된다.

- color는 CSS 변수(`--btn-color`)만 정하고, variant는 그 변수를 **어디에 쓸지**만 정한다 → 7개 규칙으로 12가지 조합. size도 같은 방식으로 `--btn-height`, `--btn-padding-x`, `--btn-font-size`만 바꾼다.
- `color-mix(in srgb, 색 10%, transparent)`로 hover용 연한 색 / 진한 색을 변수 하나에서 만든다.
- hover는 `:hover:not(:disabled)`로 비활성 버튼에서 반응하지 않게.
- 높이를 맞추려면 테두리가 없는 variant도 `border: 1px solid transparent`로 자리를 잡아둔다.

### Loading

- 스피너는 아이콘 없이 CSS로: 동그라미 + 한쪽 테두리 투명 + 회전. `1em`(글자 크기)과 `currentColor`(글자색)로 size·variant에 자동 대응.
- 너비 유지: 글자를 `display: none`이 아니라 **`visibility: hidden`** (자리는 남고 투명해짐) + 스피너를 `position: absolute; inset: 0; margin: auto`로 정중앙에.
- `aria-busy`: 화면을 볼 수 없는 스크린리더 사용자에게 "작업 중"을 알린다. 장식용 스피너는 `aria-hidden="true"`.

## 막혔던 점

- **`ComponentProps`를 `children` 타입으로 씀** → 문자열을 넣을 때마다 타입 에러 19개. "속성 묶음 타입"이라는 걸 이해하고 `extends`로 해결.
- **disabled 버튼이 안 흐려짐** → `aria-busy={false}`가 DOM에 `aria-busy="false"` **문자열로 남아서** `:not([aria-busy])`가 절대 맞지 않았다.
  - `aria-*`, `data-*`는 `false`도 `"false"`로 찍힌다. (`disabled` 같은 HTML 불리언 속성만 `false`일 때 사라짐)
  - 해결: `aria-busy={loading || undefined}` → `undefined`면 React가 속성을 아예 안 찍는다.

## 결정한 것

| 항목           | 결정                    | 이유                                                                                                                                                                  |
| -------------- | ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 스타일 방식    | `data-*`                | variant·size는 "옵션"이므로. 개발자 도구에서 바로 보이고 `aria-*`와 같은 속성 선택자로 통일                                                                           |
| disabled 커서  | `not-allowed`           | 기본 화살표 커서만 두면 클릭할 수 있을 것처럼 보임. 처음엔 `default`였는데 Input과 나란히 두니 커서가 달라서 맞춤                                                     |
| loading 커서   | `default`               | 스피너가 이미 있어서 `progress` 커서까지 쓰면 이중 표현이라 어지러움                                                                                                  |
| loading 투명도 | 1 (흐리지 않음)         | "비활성"과 "작업 중"은 다른 상태                                                                                                                                      |
| 줄바꿈         | `white-space: nowrap`   | 너비를 고정하지 않아도 부모(flex 등)가 좁으면 버튼이 줄어들며 줄바꿈된다. 한글은 띄어쓰기 없이도 글자 단위로 쪼개져서, 고정 높이 밖으로 글자가 삐져나왔다 (직접 확인) |
| `cx` 타입      | `string \| undefined`만 | 필요할 때 넓힌다. 조건부 클래스(`cond && styles.x`)를 쓰게 되면 `false \| null` 추가                                                                                  |

## 다음에 해볼 것

- [ ] `startIcon` / `endIcon` (서비스의 "⬇ 내보내기" 같은 버튼)
- [ ] `fullWidth`
- [ ] 데모 `LoadingButton`의 `setTimeout` 정리 → Toast 만들 때 `useEffect` cleanup과 함께
