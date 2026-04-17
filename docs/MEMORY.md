# 한국 여행 랜덤 뽑기 앱 - 리서치 메모리 목차

> 멀티 에이전트 리서치 결과물 | 2026-04-17

---

## 현재 앱 상태

- **파일**: `../index.html` (단일 파일 바닐라 HTML/JS)
- **여행지**: 40개+ (서울/강원/부산/제주/경주/전라/충청)
- **기능**: 카테고리 필터, 플립 카드 애니메이션, 뽑기 이력

---

## 리서치 문서 목록

| 문서 | 내용 | 핵심 액션 |
|------|------|----------|
| [경쟁 앱 분석](./competitor-analysis.md) | 7개 경쟁 서비스 분석, 차별화 기회 | "결정 장애 해결사" 포지셔닝 |
| [UX 리서치](./ux-research.md) | 중독성 패턴, 게이미피케이션, 공유 전략 | 햅틱+사운드, 스와이프 제스처, 공유 버튼 |
| [기능 아이디어](./feature-ideas.md) | Phase별 기능 로드맵, 바이럴 전략 | OG 메타+URL 공유+카톡 버튼 (Phase 1) |
| [기술 스택](./tech-stack.md) | Vue3+Vite, 무료 API, 배포 전략 | Vercel + Kakao Map + OpenWeatherMap |

---

## 핵심 인사이트 요약

### 차별화 포인트
- 국내 경쟁 앱들은 모두 "탐색" 도구 → 우리는 **"결정"** 도구
- 게임 UX + 한국 여행 특화 교차점에 **경쟁 공백** 존재
- **결과 카드 소셜 공유**가 최대 바이럴 엔진

### 즉시 구현할 Top 5
1. **카카오톡 공유 버튼** + OG 메타데이터 (바이럴 핵심)
2. **햅틱 피드백 + 효과음** (중독성 40% 증가)
3. **결과 URL 공유** (`?dest=경복궁`)
4. **찜 기능** (localStorage)
5. **카카오맵 통합** (여행지 위치 표시)

### 추천 기술 스택
```
Frontend:  Vue 3 + Vite
지도:      Kakao Map API (무료 10만 calls/day)
날씨:      OpenWeatherMap (무료 1,000 calls/day)
배포:      Vercel (무료)
```

---

## 로드맵 한눈에 보기

```
Phase 1 (1~2일): OG 메타 + URL 공유 + 카톡 공유
Phase 2 (1주):   찜 + 카카오맵 + 날씨 + 친구 도전
Phase 3 (1달):   Vue3 마이그레이션 + PWA + 커뮤니티
```

---

## 참고 링크

- Kakao Map API: https://developers.kakao.com/docs/latest/ko/local/guide
- OpenWeatherMap: https://openweathermap.org/api
- 한국관광공사 API: https://api.visitkorea.or.kr
- Vercel 배포: https://vercel.com/docs
- html2canvas (결과 이미지화): https://html2canvas.hertzen.com
