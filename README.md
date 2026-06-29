# 오늘의 증거 (Proof of Today)

90일 뒤 되고 싶은 나를 정하고, 현실 제약을 반영해 **오늘 할 수 있는 행동 한 가지**를
제안하며, 어려운 날에는 행동을 더 작게 다시 설계해 주는 **AI 실행 코치** MVP입니다.

> 단순 습관 추적 앱이 아닙니다. 스트릭·실패 같은 표현을 쓰지 않고,
> 멈추지 않도록 계획을 줄여서라도 다시 시작하게 돕습니다.

- 모바일 우선 PWA (390px 기준 최적화, 데스크톱에서는 앱 화면이 중앙에 배치)
- 백엔드·로그인 없이 **localStorage** 만으로 동작
- 행동 생성은 **결정론적 규칙 엔진**으로 구현 — 이후 LLM API로 교체 가능하도록 분리

---

## 화면 구성 (5개)

1. **온보딩** — 90일 뒤 모습, 하루 가능한 시간, 자주 무너지는 이유를 선택
2. **90일의 나** — 입력을 바탕으로 정체성 문장을 자동 생성하고 직접 수정
3. **오늘** — 앱의 핵심. 오늘의 한 행동 / 예상 시간 / `완료했어요` / `오늘은 어려워요`
4. **리셋 바텀시트** — 어려운 이유를 고르면 행동을 더 작게 다시 설계
5. **이번 주의 증거** — 완료한 행동, 증거 개수, 다음 주 방향, 미래의 내가 보내는 편지

---

## 기술 스택

- Vite + React + TypeScript
- Tailwind CSS
- Lucide React (아이콘)
- localStorage (데이터 저장)
- PWA (manifest + 아이콘)

---

## 로컬 실행법

```bash
npm install      # 의존성 설치
npm run dev      # 개발 서버 실행 (기본 http://localhost:5173)
```

> 개발 환경에서는 화면 우측 상단 플라스크 아이콘에서 **데모 데이터 불러오기 / 전체 초기화**를
> 사용할 수 있습니다.

---

## 빌드법

```bash
npm run build    # 타입 검사(tsc) 후 dist/ 에 정적 파일 생성
npm run preview  # 빌드 결과 미리보기
```

- `npm run lint` 로 타입 오류만 따로 확인할 수 있습니다 (`tsc --noEmit`).
- PWA 아이콘은 `scripts/generate-icons.mjs` 로 생성합니다 (이미 `public/` 에 포함).
  다시 만들려면: `node scripts/generate-icons.mjs`

---

## Render 배포법 (Static Site)

이 저장소에는 `render.yaml` 이 포함되어 있어 두 가지 방법으로 배포할 수 있습니다.

### 방법 A — Blueprint (권장)

1. Render 대시보드 → **New + → Blueprint**
2. 이 저장소를 선택하면 `render.yaml` 설정이 자동 적용됩니다.
3. 생성을 누르면 빌드 후 배포됩니다.

### 방법 B — 수동 설정

1. Render 대시보드 → **New + → Static Site**
2. 저장소 연결 후 아래 값을 입력합니다.
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
3. SPA 라우팅을 위해 **Redirects/Rewrites** 에 규칙을 추가합니다.
   - Source: `/*` → Destination: `/index.html` (Type: **Rewrite**)

---

## Vercel 배포법

저장소에 `vercel.json` 이 포함되어 있어 프레임워크(Vite)·빌드·SPA 라우팅이 자동 적용됩니다.

### 방법 A — 대시보드 (권장)

1. [vercel.com](https://vercel.com) → **Add New… → Project**
2. 이 저장소를 **Import** 합니다.
3. Framework Preset 이 **Vite** 로 자동 감지됩니다. 그대로 **Deploy** 를 누릅니다.
   - Build Command: `npm run build` · Output Directory: `dist` (자동 입력)
4. 배포가 끝나면 `https://<프로젝트명>.vercel.app` 에서 열립니다.

### 방법 B — CLI

```bash
npm i -g vercel     # 최초 1회
vercel              # 미리보기 배포
vercel --prod       # 프로덕션 배포
```

> `vercel.json` 의 `rewrites` 규칙이 모든 경로를 `/index.html` 로 보내 SPA 라우팅을 처리합니다.

---

## 프로젝트 구조

```
src/
  components/      재사용 UI (버튼, 바텀시트, 바텀내비, 리셋시트, 개발도구 등)
  pages/           5개 화면 (Onboarding, FutureSelf, Today, WeeklyEvidence)
  hooks/
    useAppData.ts  앱 전역 상태 + 동작을 모은 단일 훅
  lib/
    storage.ts         localStorage 저장소 계층 (→ Supabase 등으로 교체 지점)
    actionGenerator.ts 오늘의 행동 생성·축소 규칙 엔진 (→ LLM 교체 지점)
    futureSelf.ts      정체성/약속 문장 생성 규칙
    date.ts            날짜·주차 계산
    id.ts              고유 ID 생성
  data/
    onboardingOptions.ts  온보딩·리셋 선택지
    demoData.ts           개발용 데모 데이터
  types/             공용 타입 정의
  App.tsx            화면 전환(라우팅 대용) 로직
```

---

## 주요 로직 요약

### 데이터 모델 (`src/types`)

- `UserProfile` — 목표 유형, 하루 가능 시간, 무너지는 이유, 정체성/약속 문장, 시작일
- `DailyAction` — 날짜별 오늘의 행동 (`pending` / `completed` / `adjusted`)
- `EvidenceLog` — 완료할 때마다 쌓이는 증거 기록

### 오늘의 행동 생성 (`actionGenerator.ts`)

- `generateDailyAction(profile, date)` — 목표 + 가능 시간에 맞춰 행동 1개 생성 (결정론적)
- `adjustForReason(profile, action, reason)` — "오늘은 어려워요" 이유별 축소 규칙
  - 시간이 없어요 → 5분 행동 / 너무 피곤해요 → 회복·3분 행동
  - 무엇부터 → 첫 단계만 / 하기 싫어요 → 2분 시작 행동
  - 며칠을 놓쳤어요 → **계획 초기화 없이** "다시 시작하기" 행동 1개
- `reduceFurther(profile, action)` — "조금 더 줄여주세요" (시간 사다리로 한 단계 축소)

### 상태 관리 (`useAppData.ts`)

- 첫 로딩 시 localStorage에서 복원 → 온보딩을 끝낸 사용자는 바로 **오늘 화면**으로
- 오늘 날짜의 행동이 없으면 자동 생성·저장 (새로고침해도 유지)
- `completeToday` 가 `EvidenceLog` 를 추가하고, 이번 주 증거 개수를 계산

### 교체 지점 (확장 설계)

- **AI 연동**: `actionGenerator.ts` 의 함수 입력/출력만 유지하면 LLM 호출로 교체 가능
- **원격 저장**: `storage.ts` 인터페이스를 유지한 채 Supabase 등으로 교체 가능

---

## 제품 원칙

- 사용자를 죄책감 들게 하지 않습니다. "스트릭이 끊겼다", "실패" 같은 표현을 쓰지 않습니다.
- 하루 목표는 **최대 1개**만 표시합니다.
- 미래의 나는 정답을 강요하지 않고, 오늘 가능한 행동을 함께 찾습니다.
- 의료·치료·정신건강 진단/상담처럼 보이는 표현은 사용하지 않습니다.
- 달성하지 못한 날에도 계획을 줄여 다시 시작하도록 돕습니다.
