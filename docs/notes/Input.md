# Input / Textarea

> Level 1 · 2026-12-10 ~ 2026-12-15

## 한 줄 요약

네이티브 `<input>` / `<textarea>`를 감싸서 **label · message · error를 접근성까지 연결**하고, Controlled와 Uncontrolled를 **둘 다 지원하는** 입력 컴포넌트.

## 배운 점

### Uncontrolled vs Controlled

- 차이는 **입력값의 주인이 누구냐**다.

  |             | Uncontrolled               | Controlled                        |
  | ----------- | -------------------------- | --------------------------------- |
  | 값의 주인   | DOM(브라우저)              | React state                       |
  | 쓰는 법     | `defaultValue` (처음 값만) | `value` + `onChange`              |
  | 값 읽기     | `ref`로, 필요할 때         | state에 항상 있음                 |
  | 어울리는 곳 | 제출할 때만 값이 필요한 폼 | 글자 수, 실시간 검증, 초기화 버튼 |

- 공용 컴포넌트는 둘 중 하나를 고르지 않는다. 안에 `useState`를 두지 않고 `value`, `defaultValue`, `onChange`를 `...rest`로 넘기면 **쓰는 쪽이 고른다.**
- 한 칸에 `value`와 `defaultValue`를 같이 주면 안 된다. 값의 주인은 하나여야 한다. (콘솔 에러가 남)
- `value`만 주고 `onChange`를 빼면 글자가 안 쳐진다. 입력 → `onChange` → `setState` → 다시 렌더링 → 새 `value` 표시, 이 한 바퀴가 돌아야 화면이 바뀐다.

### onChange 가로채기

- `<textarea>`의 `onChange` 자리는 하나뿐이라, 글자 수를 세려고 `handleChange`를 달면 부모의 `onChange`가 밀려난다. 그래서 안에서 **직접 불러준다.**

```tsx
function handleChange(e: ChangeEvent<HTMLTextAreaElement>) {
  setText(e.target.value); // 글자 수용 기록 (Uncontrolled일 때만 쓰임)
  if (onChange) onChange(e); // 부모에게 전달
}
```

- `handleChange` 안에서 `value`는 **아직 이전 값**이다. 방금 입력된 값은 `e.target.value`에 있다. (`"abc"`에 `d`를 치면 `value`는 `"abc"`, `e.target.value`는 `"abcd"`)

### ref 전달 (React 19)

- React 19부터 `ref`는 일반 prop이다. `ComponentProps<"input">`에 이미 들어 있어서 `...rest`로 넘기기만 하면 되고, `forwardRef`가 필요 없다.
- `useRef<HTMLInputElement>(null)`로 타입을 주고, `current`는 `null`일 수 있으니 `ref.current?.focus()`로 부른다.

### Props 타입

- `<input>`에는 이미 네이티브 `size`(`number`, 글자 수)가 있어서 `size?: "sm" | "md" | "lg"`를 그냥 선언하면 충돌한다. `Omit<ComponentProps<"input">, "size">`로 빼고 다시 정의한다.
- `<textarea>`에는 `size`가 없어서 `Omit`이 필요 없다.

### 접근성 연결

- **label ↔ input**: `htmlFor`와 `id`. `id`는 `useId()`로 만들고, 사용자가 `id`를 주면 그걸 우선한다 (`id ?? autoId`).
- **input ↔ 메시지**: `aria-describedby`에는 문구가 아니라 **메시지 요소의 `id`** 를 넣는다. 메시지가 없으면 `undefined`로 둬서 없는 `id`를 가리키지 않게 한다.
- **에러 상태**: `aria-invalid={error ? true : undefined}`. Button의 `aria-busy`와 같은 패턴이다.

### 스타일

- CSS 변수는 **자식에게만** 상속된다. 형제 요소에 선언하면 전달되지 않는다.
- 형제 선택자 `+`는 **바로 다음 형제**만 고른다. Textarea는 메시지가 `.footer` 안에 들어가서 `.input[aria-invalid="true"] + .footer .message`로 바꿨다.
- 높이는 세로 padding이 아니라 `height`로 정해야 Button(28 / 36 / 44px)과 딱 맞는다.
- 글자 수를 오른쪽 끝에 두려면 `margin-left: auto`. `justify-content: space-between`은 메시지가 없으면 글자 수가 왼쪽으로 붙는다.
- 다크 모드에서는 입력칸 배경이 브라우저 기본 회색이 되므로 `background-color: var(--color-surface)`로 지정한다.

## 막혔던 점

- **`label`을 `id`로 씀** → 같은 라벨이 두 개면 `id`가 겹쳐서 두 번째 라벨을 눌러도 첫 번째 칸에 포커스가 갔다. `useId()`로 해결.
- **Controlled 글자 수가 틀림** → 안쪽 복사본 `text`를 셌더니 `handleChange`가 안 불리는 두 경우를 놓쳤다.
  - 부모가 처음부터 `value="abc"`를 줌 → `text`의 초기값은 `defaultValue`라서 0으로 표시
  - 부모가 "비우기"로 `""`를 넣음 → 입력이 아니라 `handleChange`가 안 불려서 이전 값으로 표시
  - 해결: `String(value ?? text).length`. 부모 값이 있으면 그걸, 없으면 내 기록을 센다.
- **`arai-invalid` 오타** → `-`가 들어간 JSX 속성은 TypeScript가 잡아주지 않는다. 콘솔 경고로만 알 수 있으니 **콘솔도 확인하는 습관**.

## 결정한 것

| 항목             | 결정                                         | 이유                                                              |
| ---------------- | -------------------------------------------- | ----------------------------------------------------------------- |
| 값 관리          | 컴포넌트 안에 state 없음 (글자 수용 제외)    | Controlled / Uncontrolled를 쓰는 쪽이 고르게                      |
| message vs error | 둘 다 있으면 error만 표시                    | 메시지 `<p>`를 하나로 두어 `aria-describedby`가 하나만 가리키게   |
| disabled 커서    | `not-allowed`                                | 입력칸은 "못 쓴다"를 분명히.                                      |
| Textarea 크기    | `size` 없음, `resize: vertical`              | 높이는 내용에 따라 사용자가 늘리고, 가로로 늘리면 레이아웃이 깨짐 |
| 파일 구조        | Input과 Textarea가 `Input.module.css`를 공유 | 테두리·에러·disabled 스타일이 같음                                |

## 다음에 해볼 것

- [ ] Input과 Textarea에 중복된 label / message 부분을 공통 컴포넌트로 분리 (참고: `docs/reference/Input/Field.tsx`)
- [ ] Uncontrolled Textarea에서 `form.reset()` 하면 글자 수가 갱신되지 않는 문제
- [ ] 사용자가 직접 준 `aria-describedby`와 메시지 `id` 합치기
