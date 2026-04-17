# 기술 스택 & 아키텍처 리서치

## 프레임워크 선택

| | 바닐라 JS | Vue 3 | React/Next.js | Svelte |
|--|----------|-------|---------------|--------|
| 번들 크기 | ~5KB | ~35KB | ~40KB | ~8KB |
| 학습곡선 | 없음 | 낮음 | 중간 | 중간 |
| 생태계 | 제한적 | 중간 | 매우 큼 | 성장 중 |
| 성능 | 우수 | 우수 | 좋음 | 최우수 |

### 추천: Vue 3 + Vite
- 현재 바닐라 코드를 단계적으로 컴포넌트화 가능
- 낮은 학습곡선, 뛰어난 DX
- 작은 번들 크기

---

## 무료 API 목록

### 지도
| API | 무료 한도 | 용도 |
|-----|---------|------|
| **Kakao Map API** | 10만 calls/day | 위치 표시, 경로, 주변 검색 |
| Naver Map | 일일 제한 | 백업용 |

### 날씨
| API | 무료 한도 | 용도 |
|-----|---------|------|
| **OpenWeatherMap** | 1,000 calls/day | 여행지 5일 예보 |
| 기상청 공공 API | 무제한 | 정확한 한국 날씨 |

### 여행 정보
| API | 무료 한도 | 용도 |
|-----|---------|------|
| **한국관광공사 API** | 무료 | 관광지 정보, 축제 일정 |
| Booking.com Affiliate | 커미션 기반 | 숙박 연계 |

### 공유
| API | 비고 |
|-----|------|
| **Kakao JS SDK** | 무료, 카카오톡 공유 |
| Web Share API | 브라우저 네이티브 |

---

## PWA 구현 요구사항

### 필수 파일
```
/
├── manifest.json
├── service-worker.js
├── icon-192.png
└── icon-512.png
```

### manifest.json
```json
{
  "name": "한국 여행 랜덤 뽑기",
  "short_name": "여행 뽑기",
  "start_url": "/",
  "display": "standalone",
  "theme_color": "#1a1a2e",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192" },
    { "src": "/icon-512.png", "sizes": "512x512" }
  ]
}
```

### 캐싱 전략
- **Cache-First**: CSS/JS/이미지
- **Stale-While-Revalidate**: API 응답 (1시간)
- **Network-First**: 실시간 날씨

---

## 배포 전략

| 플랫폼 | 특징 | 추천도 |
|--------|------|--------|
| **Vercel** (메인) | 자동 배포, 환경변수, CDN | ⭐⭐⭐⭐⭐ |
| **GitHub Pages** (백업) | 무료, Git 직접 배포 | ⭐⭐⭐⭐ |
| Cloudflare Pages | CDN 통합, Workers 지원 | ⭐⭐⭐⭐ |

---

## 성능 목표 (Core Web Vitals)

| 지표 | 목표 | 기준 |
|------|------|------|
| LCP | < 1.8s | Good < 2.5s |
| FID | < 50ms | Good < 100ms |
| CLS | < 0.05 | Good < 0.1 |
| TTFB | < 300ms | Good < 600ms |
| Bundle | < 50KB gzip | - |

---

## 마이그레이션 로드맵

### Phase 1: 기초 (1~2주)
```bash
npm create vite@latest korea-travel-picker -- --template vue
```
- App.vue, TravelCard.vue, FilterChip.vue, HistoryList.vue
- Pinia 상태관리
- GitHub 저장소 생성

### Phase 2: API 통합 (2~3주)
- Kakao Map API (위치 표시)
- OpenWeatherMap (날씨)
- Korea Tourism API (관광지 상세정보)

### Phase 3: PWA (1~2주)
- manifest.json
- Service Worker (오프라인)
- 아이콘 생성

### Phase 4: 배포 & 최적화 (1주)
- Vercel 배포 + 환경변수
- Lighthouse 95+ 목표
- Analytics 설정

---

## 최종 추천 스택 요약

```
Frontend:  Vue 3 + Vite + Pinia + Tailwind CSS
지도:      Kakao Map API
날씨:      OpenWeatherMap API
관광정보:  한국관광공사 API
공유:      Kakao JS SDK + Web Share API
배포:      Vercel + GitHub Pages (백업)
모니터링:  Vercel Analytics + Sentry (무료)
```
