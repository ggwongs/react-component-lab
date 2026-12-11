# Deploy

> 주제 노트 · 2026-12-06 ~ 2026-12-10

## 한 줄 요약

Vite + React Router SPA를 **Vercel**에 배포하고, 하위 경로에서 새로고침하면 404가 나는 문제를 `vercel.json`의 **rewrites**로 해결했다.

## 배운 점

### 호스팅 고르기

| 기준         | GitHub Pages                               | Vercel                        |
| ------------ | ------------------------------------------ | ----------------------------- |
| private repo | 유료 플랜 필요                             | 무료(Hobby)로 가능            |
| 설정         | GitHub Actions 워크플로 작성               | repo 연결 후 클릭만           |
| PR 미리보기  | 없음                                       | PR마다 미리보기 URL 자동 생성 |
| 배포 경로    | `/repo-name/` 하위 → Vite `base` 설정 필요 | 루트(`/`)                     |
| SPA 라우팅   | `404.html` 우회                            | `vercel.json` rewrites        |

- 나중에 private으로 바꿀 수도 있어서 Vercel을 골랐다.

### 새로고침하면 왜 404가 나는가

`createBrowserRouter`는 **브라우저 안에서** 경로를 해석한다. 문제는 경로를 해석하는 쪽(브라우저의 React Router)과 요청을 처음 받는 쪽(서버)이 다르다는 데서 생긴다.

| 상황                        | 일어나는 일                                                                                         | 결과    |
| --------------------------- | --------------------------------------------------------------------------------------------------- | ------- |
| 앱 안에서 링크 클릭         | React Router가 History API로 URL만 바꾸고 화면을 다시 그린다. 서버에는 요청이 가지 않는다.          | ✅ 정상 |
| 새로고침 / 주소창 직접 입력 | 브라우저가 서버에 `/components/button` 파일을 요청한다. 서버에는 `index.html`과 `assets/`밖에 없다. | ❌ 404  |

- 서버에서 막히면 `index.html`과 JS가 로드되지 않으니 **React Router는 실행될 기회조차 없다.**
- React Router만의 문제가 아니다. History 모드를 쓰는 SPA 라우터(Vue Router 등)는 모두 똑같이 겪는다.
- **로컬에서는 재현되지 않는다.** `npm run dev`와 `npm run preview`는 Vite가 모든 경로를 `index.html`로 보내준다. 그래서 배포해야만 보인다. (직접 배포해서 404를 확인했다.)
- `HashRouter`(`/#/button`)를 쓰면 `#` 뒤는 서버로 보내지지 않아서 이 문제가 없다. 대신 URL이 지저분해서 요즘은 잘 안 쓴다.

### 해결: rewrites

서버에게 "모르는 경로가 오면 일단 `/index.html`을 줘"라는 규칙을 알려준다. 경로마다 파일을 만들 필요는 없다.

```
/components/button → (서버) index.html 전달 → (브라우저) React Router가 Button 화면 렌더
```

```jsonc
// ❌ "*"는 path-to-regexp 문법이 아니고, "./"는 요청 경로 기준으로 해석될 수 있다
//    → /components/button에서 /components/index.html을 찾음
{ "source": "*", "destination": "./index.html" }

// ✅ 모든 경로를 잡고, 항상 루트의 index.html로
{ "source": "/(.*)", "destination": "/index.html" }
```

- `source`는 glob이 아니라 **path-to-regexp 문법**이다. `/`로 시작해야 하고, `(.*)`이 "아무 문자나 0개 이상"이다.
- `destination`은 **`/`로 시작하는 절대 경로**로 쓴다. 경로가 얼마나 깊든 같은 파일을 가리킨다.
- JS, CSS, `favicon.svg`가 `index.html`로 바뀌지 않을까? → Vercel은 **실제 파일이 있으면 먼저 그 파일을 주고**, 없을 때만 rewrites를 적용한다.
- `/abc`처럼 없는 경로도 `index.html`로 간다. 그러면 `routes.ts`의 `path: "*"` → `NotFound`가 받는다. 서버의 404 대신 **앱이 만든 404 페이지**가 보인다.

### 두 가지 방법: rewrites vs 프리렌더링

|         | rewrites                         | 프리렌더링 (SSG)                                  |
| ------- | -------------------------------- | ------------------------------------------------- |
| 하는 일 | 모든 경로 → `index.html` 하나    | 빌드 때 `/button/index.html`처럼 경로별 파일 생성 |
| 장점    | 규칙 한 줄, 경로가 늘어도 그대로 | SEO, 첫 로딩에 유리                               |
| 단점    | 첫 HTML이 비어 있음              | 별도 도구 필요, 동적 경로는 fallback 필요         |

현재 프로젝트에는 rewrites로 충분하다.

### 프레임워크는 어떻게 하나 (Nuxt, Next.js, React Router framework 모드)

프레임워크는 "라우터 + 서버(빌드 도구)"가 한 세트라서, 서버가 처음부터 경로를 안다.

- **SSR**: 서버가 경로를 해석해서 HTML을 만들어 준다 → 404 문제 없음.
- **정적 생성** (`nuxt generate`): 경로별로 실제 HTML 파일을 만든다.
- **SPA 모드** (`ssr: false`): 지금 프로젝트와 같은 구조지만, fallback 파일과 플랫폼별 라우팅 설정을 **자동으로** 만들어 준다.

지금 프로젝트는 React Router를 **라이브러리로** 쓰고 Vite는 정적 파일만 만들기 때문에, 서버 설정을 직접 해야 했다.

## 막혔던 점

- **`"source": "*"`, `"destination": "./index.html"`로 처음 작성** → glob처럼 생각했는데 Vercel은 path-to-regexp 문법이었다. 라우트가 `components/:id`로 한 단계 깊어서 상대 경로도 문제가 됐다. `/(.*)`와 `/index.html`로 수정.
- **처음엔 "경로마다 `/button/index.html`을 만들어야 하나?"라고 생각함** → 그건 프리렌더링 방식이다. 서버가 경로마다 파일을 가질 필요는 없고, 모르는 경로를 `index.html`로 보내는 규칙만 있으면 된다.

## 결정한 것

| 항목          | 결정                          | 이유                                                                    |
| ------------- | ----------------------------- | ----------------------------------------------------------------------- |
| 호스팅        | Vercel                        | 나중에 private으로 바꿔도 무료로 배포 가능. CI/CD를 직접 만들 필요 없음 |
| 라우터        | `createBrowserRouter` 유지    | `HashRouter`는 URL이 지저분함. rewrites 한 줄이면 해결됨                |
| 404 해결 방식 | rewrites                      | 프리렌더링은 컴포넌트 랩에는 과함                                       |
| 확인 순서     | 먼저 배포해서 404 확인 → 수정 | 로컬에서는 재현이 안 되고, 문제를 직접 봐야 해결책이 이해됨             |

## 다음에 해볼 것

- [ ] PR을 올려서 미리보기 배포 URL 써보기
