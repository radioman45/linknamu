# 링크나무 (Link in Bio)

Linktree처럼 내 모든 링크를 한 페이지에 모아두고 하나의 URL로 공유하는 서비스.
기능·범위의 기준은 PRD다. 작업 전에 반드시 읽을 것: @prd.md
화면 배치는 wireframe.png 를 따른다.

## 범위 (중요)
- 내 페이지 **1개**만 만든다. 회원가입·로그인·편집 화면은 만들지 않는다.
- 링크·프로필 정보는 코드 안의 데이터 파일(`src/data/profile.ts`)에서 관리한다.
- PRD에 없는 기능은 먼저 묻고, 승인 없이 추가하지 않는다.

## 기술 스택
- Next.js 16.5 (App Router) — 책은 14 기준이라 다른 점이 있다. 코드를 쓰기 전 @AGENTS.md 안내대로 node_modules/next/dist/docs/ 를 확인
- Tailwind CSS 4 — 설정 파일 없이 src/app/globals.css 에서 설정
- MongoDB Atlas (클릭 수 저장) / Vercel (배포)
- TypeScript

## 자주 쓰는 명령
- 개발 서버: `npm run dev` → http://localhost:3000
- 배포 전 점검: `npm run build`, `npm run lint`

## 코드 규칙
- 컴포넌트는 `src/components/` 아래에 작성
- 모바일 우선 반응형 (기준 폭 390px → 넓은 화면으로 확장)
- 다크모드는 Tailwind `dark:` 방식으로 (`<html data-theme="dark">` 기준, 값은 localStorage "theme")
- 디자인: 네오 브루탈리즘 (굵은 테두리 + 딱 떨어지는 그림자). 색은 globals.css 의 3개 변수(--paper 바탕 · --ink 먹 · --accent 연두)만 쓴다. 글꼴: 이름·버튼 나눔스퀘어라운드(font-display), 본문 Pretendard

## 보안 규칙 (절대)
- DB 주소·비밀번호 같은 비밀값은 `.env.local` 에만 둔다. 코드에 직접 쓰지 않는다.
- `.env.local` 은 절대 커밋하지 않는다. `.gitignore` 에 들어 있는지 확인한다.
- 비밀값을 화면 출력·로그·채팅에 그대로 보여주지 않는다.

## 작업 방식
- 사용자는 비개발자 초보다. 설명은 한국어로, 개발 용어는 쉬운 말로 풀어서.
- 큰 작업은 계획부터 보여주고 승인 후 진행한다.
- "완료"라고 말하기 전에 `npm run build` 가 통과하는지 확인하고, 확인한 것과 못 한 것을 구분해 보고한다.
- 작업이 끝나면 보고에 반드시 넣는다: ① 실제 설치된 스택·버전(`node_modules` 기준) ② 기존 파일(CLAUDE.md·prd.md·wireframe.png·학습노트.md·docs/)을 건드렸는지, 건드렸다면 무엇을 왜.
