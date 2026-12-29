# BookLog

읽고 싶은 책과 읽는 중인 책, 완독한 책을 기록하는 React 단일 페이지 앱입니다. 책을 등록하고, 조회하고, 수정하고, 삭제할 수 있습니다.

**배포 주소:** https://book-log-kappa.vercel.app

## 기술 스택

- React 19, JavaScript, Vite 8
- React Router 7
- Supabase
- Tailwind CSS 4

## 로컬 실행

1. 저장소를 내려받고 의존성을 설치합니다.

   ```bash
   npm install
   ```

2. 프로젝트 루트에 `.env` 파일을 만들고 Supabase 프로젝트 값을 입력합니다. `.env.example`을 참고하세요.

   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_KEY=your-supabase-publishable-key
   ```

3. Supabase에 `books` 테이블을 만들고 앱에서 사용할 데이터 접근 정책을 설정합니다.

   | 컬럼 | 타입 | 설정 |
   | --- | --- | --- |
   | `id` | `bigint` | identity 기본 키 |
   | `title` | `text` | 필수 |
   | `author` | `text` | 필수 |
   | `rating` | `int` | 선택, 1~5 |
   | `status` | `text` | `wish`, `reading`, `done` 중 하나 |
   | `review` | `text` | 선택 |
   | `created_at` | `timestamptz` | 기본값 `now()` |

   브라우저에서 Supabase를 호출하므로 publishable key를 사용하고, 테이블의 RLS와 정책을 앱 사용자에게 허용할 작업에 맞게 설정하세요. 비밀 키는 클라이언트 환경변수로 사용하지 마세요.

4. 개발 서버를 실행합니다.

   ```bash
   npm run dev
   ```

## 주요 명령어

```bash
npm run lint
npm run build
npm run preview
```

## 화면과 라우트

- `/` 홈
- `/books` 책 목록과 상태 필터
- `/books/new` 책 등록
- `/books/:id` 책 상세 및 삭제
- `/books/:id/edit` 책 수정
- 그 외 경로는 404 화면

목록과 상세 조회는 커스텀 훅에서 처리하며, Supabase CRUD 요청은 `src/lib/booksApi.js`에 모아 두었습니다. 공통 화면 레이아웃 안에서 모든 라우트를 렌더링합니다.

## Vercel 배포

1. GitHub 저장소를 Vercel에 가져옵니다. Vite 프로젝트는 기본 빌드 설정(`npm run build`, 출력 디렉터리 `dist`)을 사용합니다.
2. Vercel 프로젝트의 **Settings → Environment Variables**에 `VITE_SUPABASE_URL`과 `VITE_SUPABASE_KEY`를 등록합니다.
3. 환경변수 설정 후 재배포합니다. SPA 경로 직접 접속을 위해 저장소에 포함된 `vercel.json`이 모든 경로를 `index.html`로 다시 씁니다.
4. 배포된 도메인에서 책 등록, 조회, 수정, 삭제가 동작하는지 확인합니다.

`.env`는 Git에 올리지 않습니다. 로컬에서는 `.env.example`을 복사해 실제 값으로 채우고, GitHub나 Vercel에는 환경변수만 설정하세요.
