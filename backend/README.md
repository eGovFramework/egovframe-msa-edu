# Backend Directory

이 디렉토리는 egovframe-msa-edu 프로젝트의 백엔드 마이크로서비스들을 포함합니다.

## 구조
- `apigateway/`: API Gateway 서비스 (포트 8000)
- `board-service/`: 게시판 서비스
- `config/`: Config 서버 (Spring Cloud Config, 포트 8888). 서비스 설정 yml 은 루트의 `/config` 디렉토리에 있다.
- `discovery/`: 서비스 디스커버리 (Eureka, 포트 8761)
- `portal-service/`: 포탈 서비스
- `reserve-check-service/`: 예약 확인 서비스
- `reserve-item-service/`: 예약 품목 서비스
- `reserve-request-service/`: 예약 요청 서비스
- `user-service/`: 사용자 서비스

각 디렉토리에는 해당 마이크로서비스의 소스 코드와 문서가 포함되어 있습니다.
업무 서비스(user, portal, board, reserve-*)는 `server.port: 0`(랜덤 포트)으로 기동하여 Eureka 에 등록되며, API Gateway(`/<서비스명>/**`)를 통해 호출됩니다.

## 빌드 (Gradle)
- 각 서비스는 `org.egovframe.boot:egovframe-boot-starter-parent:5.1.0` (Spring Boot 3.5.16 · Spring Cloud 2025.0.3 · JDK 17) 을 BOM 으로 import 하는 독립 Gradle 프로젝트이며, 서비스마다 `settings.gradle` 과 Gradle Wrapper(`gradlew`, Gradle 8.14.3)를 가진다.
- `settings.gradle`(이 디렉토리)은 전체 서비스를 한 번에 빌드하기 위한 멀티 프로젝트 설정이다.
  - 전체 빌드 : `./gradlew clean build` (테스트 제외 : `./gradlew clean build -x test`)
  - 단일 서비스 : `./gradlew :user-service:bootJar` 또는 `cd user-service && ./gradlew clean bootJar`
- 빌드 결과물은 각 서비스의 `build/libs/<서비스명>.jar` 에 생성된다. (Dockerfile, DockerfileK8s, manifest.yml 이 이 경로를 사용한다)
- 기존 공통 모듈(egovframe-cloud-module-common)은 제거되었으며 필요한 클래스는 각 서비스에 포함되어 있다.

## 공통 개발/실행 방법
각 서비스별 README를 참고하거나, 루트 README를 참고하세요.

## 예약 서비스 오류 응답

`reserve-check-service`, `reserve-item-service`, `reserve-request-service`는 각 서비스에 포함된
reactive 예외 advice(`org.egovframe.cloud.reactive.exception.ExceptionHandlerAdvice`)를
스캔하여 컨트롤러 오류를 JSON으로 반환합니다.
응답에는 `timestamp`, `message`, `status`, `code`, `errors`가 포함됩니다.
존재하지 않는 엔티티의 업무 오류는 HTTP 400 / `E003`, 처리되지 않은 예외는
HTTP 500 / `E999`입니다. 기존 `@Valid` 경로의 입력 오류는 HTTP 400 / `E001`이며
`errors`에 `field`, `rejectedValue`, `message`이 포함됩니다.
상태코드를 지정해 던진 `ResponseStatusException`은 그 상태코드를 유지하고, 없는 경로는 HTTP 404입니다.

예약 신청 API의 입력 검증과 예약 소유자 결정 방식은
`reserve-request-service/README.md`의 "예약 신청 입력 검증"을 참고하세요.

각 예약 서비스 디렉터리에서 `./gradlew test --tests '*ReactiveErrorResponseTest'`로
실제 HTTP 라우팅, JWT 인증, 예외 응답 회귀 테스트를 실행할 수 있습니다.
테스트는 서비스 경계를 모의 처리하고 외부 설정/검색/메시징 및 SQL 초기화를 끄므로
MySQL·RabbitMQ 연동이나 전체 예약 업무의 종단간 검증을 의미하지 않습니다.
