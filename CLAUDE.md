# BookLog — Codyssey Mission 2

React SPA 학습 미션. 마감 2026-12-15(화). 평가 기준은 UI 퀄리티가 아니라 **React 구조와 데이터 흐름**.
나는 학습자다. 코드를 작성할 때 "왜 이렇게 했는지"를 짧게 설명해 주고, 한 번에 너무 많은 파일을 바꾸지 말 것. 설명은 한국어로.

## 스택
- React 19 + Vite 8, JavaScript (TypeScript 아님)
- React Router 7 (`react-router` 패키지, `react-router-dom` 아님)
- Supabase (`@supabase/supabase-js`), 테이블 `books`
- Tailwind CSS 4 (`@tailwindcss/vite`)
- 배포: Vercel

## books 테이블
id(bigint identity), title(text, 필수), author(text, 필수), rating(int 1~5), status(text: wish | reading | done), review(text), created_at

## 폴더 구조 (유지할 것)
- `src/pages/` 라우트 단위 화면
- `src/components/` 재사용 UI 컴포넌트 (props로만 동작, Supabase 직접 호출 금지)
- `src/hooks/` 커스텀 훅 (useBooks, useBook 등)
- `src/lib/` supabase 클라이언트, booksApi.js(CRUD 함수)

## 라우트
`/`, `/books`, `/books/new`, `/books/:id`, `/books/:id/edit`, `*`(NotFound) — 모두 Layout(헤더/네비) 안에

## 필수 요구사항 체크리스트
- [ ] 라우트 5개 이상 + 404 + 네비게이션 링크
- [ ] 재사용 컴포넌트 8개 이상 (prop에 따라 동작/표시가 달라짐)
- [ ] 로딩/에러/빈 상태는 Loading / ErrorState / EmptyState 컴포넌트로 모든 핵심 화면에서 통일
- [ ] 데이터 조회 흐름 중 1개 이상 커스텀 훅
- [ ] CRUD 전부 Supabase 원격 데이터 기준
- [ ] 폼: controlled input, 필수값 검증, 필드 근처 에러 메시지, 제출 중 버튼 비활성화, 요청 실패 시 화면에 표시
- [ ] 등록/수정 성공 → 이동, 삭제 후 → 목록으로 이동/갱신
- [ ] 상태 변경 → 렌더링 변화 지점 3곳 이상 (예: 상태 필터 → 목록, 별점 입력 → 미리보기, 저장 성공 → 알림)
- [ ] Vercel 배포 + 환경변수 등록 + SPA rewrite(vercel.json), 배포 URL에서 CRUD 전부 동작
- [ ] README: 로컬 설치/실행 방법, 기술 스택

## 보안 규칙
- `.env`는 절대 커밋하지 않는다. `.gitignore`에 `.env`가 있는지 항상 확인 (Vite 기본 .gitignore엔 없음).
- 환경변수: `VITE_SUPABASE_URL`, `VITE_SUPABASE_KEY`. `.env.example`만 커밋.

## 일정
- 일: 세팅, 라우팅, 목록/상세, 상태 컴포넌트, 훅 (Step 1)
- 월: 폼, 등록/수정/삭제, 재사용 컴포넌트 보강, 이벤트→렌더 3곳 (Step 2)
- 화: GitHub, Vercel 배포, README, 최종 점검 (Step 3), 여유 있으면 보너스(Toast Context, useMemo)
