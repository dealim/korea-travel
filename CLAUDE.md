# 한국 여행 랜덤 뽑기 - 프로젝트 루트

## 개요
한국 여행지 랜덤 뽑기 풀스택 앱.
- **백엔드**: Spring Boot 3 + Kotlin (포트 8080)
- **프론트엔드**: React 18 + Vite + Radix UI (포트 3000)
- **레거시**: `index.html` (바닐라 HTML/JS, 독립 실행 가능)

## 디렉토리 구조
```
korea-travel-picker/
├── backend/          # Spring Boot API
├── frontend/         # React 앱
├── docs/             # 리서치 문서 (MEMORY.md 목차)
├── index.html        # 레거시 바닐라 버전 (참조용)
└── .claude/          # Claude Code 하네스 설정
```

## 빠른 시작

### 백엔드
```bash
cd backend
./gradlew bootRun
# → http://localhost:8080/api/destinations
# → http://localhost:8080/h2-console (dev DB UI)
```

### 프론트엔드
```bash
cd frontend
npm install
npm run dev
# → http://localhost:3000
```

### 레거시
```bash
open index.html
```

## API 엔드포인트 요약
| Method | Path | 설명 |
|--------|------|------|
| GET | /api/destinations | 전체 목록 |
| GET | /api/destinations/random?tags=자연&exclude=1,2 | 랜덤 뽑기 |
| GET | /api/destinations/tags | 태그 목록 |
| POST | /api/destinations/{id}/like | 좋아요 |

## 주요 설계 원칙
- 프론트는 백엔드 없이도 동작 (레거시 index.html)
- 백엔드는 stateless REST; 세션 없음
- CORS: 개발 시 `localhost:3000` 허용, 운영 시 환경변수로 제어
- 데이터: 개발=H2 인메모리, 운영=PostgreSQL

## 환경변수 (운영)
```
DATABASE_URL=jdbc:postgresql://...
DATABASE_USERNAME=...
DATABASE_PASSWORD=...
```

## 참고 문서
- [리서치 메모리](./docs/MEMORY.md)
- [경쟁 분석](./docs/competitor-analysis.md)
- [UX 리서치](./docs/ux-research.md)
- [기능 아이디어](./docs/feature-ideas.md)
- [기술 스택](./docs/tech-stack.md)
