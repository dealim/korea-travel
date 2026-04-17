# Backend - Spring Boot + Java

## 기술 스택
- **언어**: Java 21
- **프레임워크**: Spring Boot 3.3
- **DB**: H2 (dev) / PostgreSQL (prod)
- **ORM**: Spring Data JPA + Hibernate
- **빌드**: Gradle Kotlin DSL (소스는 Java)

## 실행
```bash
./gradlew bootRun                    # 개발 (H2)
./gradlew bootRun --args='--spring.profiles.active=prod'  # 운영
./gradlew test                       # 테스트
./gradlew build                      # 빌드 (fat jar)
```

## 패키지 구조
```
com.koreatravel/
├── KoreaTravelApplication.kt   # 진입점
├── controller/
│   └── DestinationController.kt  # REST 엔드포인트
├── service/
│   └── DestinationService.kt     # 비즈니스 로직
├── domain/
│   └── Destination.kt            # JPA 엔티티
├── repository/
│   └── DestinationRepository.kt  # 데이터 접근
└── dto/
    └── DestinationDto.kt         # 요청/응답 DTO
```

## 코딩 컨벤션
- **엔티티**: `domain/` 패키지, JPA 어노테이션만 사용
- **서비스**: `@Transactional(readOnly = true)` 기본, 쓰기만 `@Transactional`
- **컨트롤러**: DTO 변환은 서비스에서, 컨트롤러는 라우팅만
- **예외**: `NoSuchElementException` → 404, `IllegalArgumentException` → 400
- **테스트**: `@SpringBootTest` 통합 테스트 + `@WebMvcTest` 슬라이스 테스트

## 새 엔티티 추가 시
1. `domain/` 에 엔티티 클래스 작성
2. `repository/` 에 JpaRepository 인터페이스
3. `dto/` 에 Response/Request DTO + `from()` 팩토리
4. `service/` 에 비즈니스 로직
5. `controller/` 에 REST 엔드포인트
6. `data.sql` 에 초기 데이터

## 주의사항
- `data.sql`은 `ddl-auto: create-drop` + `defer-datasource-initialization: true` 조합에서만 실행됨
- 운영 프로파일에서는 `ddl-auto: validate` — 스키마 변경은 Flyway/Liquibase 사용
- `@ElementCollection` 태그는 N+1 주의 → `EAGER` 로딩 적용됨
