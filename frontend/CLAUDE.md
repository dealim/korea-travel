# Frontend - React + Vite + Radix UI

## 기술 스택
- **React 18** + TypeScript (strict)
- **Vite 5** — 번들러, dev proxy → `localhost:8080`
- **Radix UI** — 비주얼 없는 접근성 완비 프리미티브
- **Tailwind CSS 3** — 유틸리티 스타일링
- **TanStack Query v5** — 서버 상태 관리
- **Axios** — HTTP 클라이언트

## 실행
```bash
npm install
npm run dev       # → http://localhost:3000 (백엔드 프록시 포함)
npm run build     # 프로덕션 빌드
npm test          # Vitest 단위 테스트
```

## 디렉토리 구조
```
src/
├── components/       # UI 컴포넌트 (Radix 기반)
│   ├── TravelCard.tsx      # 결과 카드 + 공유/좋아요
│   └── FilterChips.tsx     # 카테고리 필터 (Radix ToggleGroup)
├── hooks/            # React Query 훅
│   └── useDestinations.ts
├── lib/
│   ├── api.ts        # Axios API 클라이언트
│   └── utils.ts      # cn(), haptic(), shareDestination()
├── styles/
│   └── globals.css   # Tailwind + 커스텀 애니메이션
├── App.tsx           # 루트 컴포넌트 (QueryClientProvider 포함)
└── main.tsx          # 진입점
```

## 코딩 컨벤션

### 컴포넌트
- **Radix UI 프리미티브 우선** — Dialog, Select, Toast, Tooltip 등은 반드시 Radix 사용
- Props 인터페이스는 컴포넌트 파일 상단에 `interface Props` 로 정의
- 스타일: `cn()` (clsx + tailwind-merge) 사용, 인라인 style은 동적 값에만

### 상태 관리
- **서버 상태**: TanStack Query (`useQuery`, `useMutation`)
- **UI 상태**: `useState` — 전역 상태 라이브러리 불필요 수준 유지
- Query key 컨벤션: `['resource', ...params]`

### API 호출
- 모든 호출은 `src/lib/api.ts` 의 `destinationApi` 경유
- 직접 `fetch`/`axios` 호출 금지

### 타입
- `src/lib/api.ts` 에서 export 한 인터페이스 재사용
- `any` 금지; 불가피하면 `unknown` + 타입 가드

## Radix UI 사용 패턴
```tsx
// ToggleGroup (FilterChips)
<ToggleGroup.Root type="multiple" value={...} onValueChange={...}>
  <ToggleGroup.Item value="태그">태그</ToggleGroup.Item>
</ToggleGroup.Root>

// Toast
<Toast.Provider>
  <Toast.Root open={open} onOpenChange={setOpen}>
    <Toast.Description>메시지</Toast.Description>
  </Toast.Root>
  <Toast.Viewport />
</Toast.Provider>

// Tooltip
<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger asChild><button>...</button></Tooltip.Trigger>
    <Tooltip.Portal>
      <Tooltip.Content>설명<Tooltip.Arrow /></Tooltip.Content>
    </Tooltip.Portal>
  </Tooltip.Root>
</Tooltip.Provider>
```

## 새 컴포넌트 추가 시
1. `src/components/ComponentName.tsx` 생성
2. Radix 프리미티브 import 후 `asChild` 패턴으로 스타일 적용
3. Props 타입 명시
4. `App.tsx` 에서 import

## 백엔드 없이 개발할 때
`src/lib/api.ts` 의 함수를 mock으로 교체하거나,
`vite.config.ts` proxy를 비활성화하고 로컬 fixtures 사용.

## 환경변수
```
VITE_API_BASE_URL=https://api.example.com  # 운영 API (선택)
```
