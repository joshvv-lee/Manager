# ThreadDay

대화하듯 일정을 입력하면 이벤트·안건·할 일을 구조화하는 모바일 우선 개인 생산성 UI입니다. KakaoTalk의 친숙한 말풍선 UX를 차분한 업무용 디자인으로 재해석했습니다.

## 현재 범위

- 모바일, 태블릿과 Samsung DeX, 데스크톱 반응형 3-pane UI
- 자연어 입력 → 모의 AI 파싱 → 확인 카드 → 모의 캘린더 추가 흐름
- Thread, Message, Calendar Event, Agenda, Task PostgreSQL 스키마와 RLS
- 웹 앱 manifest와 아이콘을 포함한 PWA 설치 준비
- **OpenAI, Google Calendar, Supabase production API는 연결하지 않았습니다.**

## 실행

Node.js 18.17 이상이 필요합니다.

```bash
npm install
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다. 프로덕션 빌드는 `npm run build`, 실행은 `npm start`를 사용합니다.

## 데이터베이스

1. Supabase 프로젝트를 만들거나 로컬 Supabase를 실행합니다.
2. SQL Editor에서 `supabase/schema.sql`을 실행합니다.
3. 향후 `.env.local`에 Supabase URL 및 anon key를 추가합니다. 현재 UI는 환경 변수 없이 동작합니다.

스키마는 모든 데이터가 로그인한 사용자 소유 Thread를 통해 격리되도록 Row Level Security 정책을 포함합니다.

## 모의 파서

`lib/mock-ai.ts`의 `parseScheduleMock`은 한국어의 `오늘/내일`, `오전/오후 N시`, `N시간`을 단순 규칙으로 읽습니다. 실제 연동 단계에서는 이 함수의 반환 타입을 유지한 채 서버 전용 OpenAI 호출로 교체할 수 있습니다. Google Calendar 생성 또한 현재 확인 완료 상태만 표시하며 외부 요청은 보내지 않습니다.

## 구조

```text
app/                 Next.js App Router UI
lib/mock-ai.ts       클라이언트용 규칙 기반 모의 파서
public/              PWA manifest 및 아이콘
supabase/schema.sql  PostgreSQL 테이블, 인덱스, RLS
```
