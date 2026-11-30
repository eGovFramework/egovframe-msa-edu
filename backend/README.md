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
- 각 서비스는 `org.egovframe.boot:org.egovframe.boot.starter.parent:4.3.2` (Spring Boot 2.7.18 · Spring Cloud 2021.0.9 · JDK 1.8) 을 BOM 으로 import 하는 독립 Gradle 프로젝트이며, 서비스마다 `settings.gradle` 과 Gradle Wrapper(`gradlew`, Gradle 8.14.3)를 가진다.
- `settings.gradle`(이 디렉토리)은 전체 서비스를 한 번에 빌드하기 위한 멀티 프로젝트 설정이다.
  - 전체 빌드 : `./gradlew clean build` (테스트 제외 : `./gradlew clean build -x test`)
  - 단일 서비스 : `./gradlew :user-service:bootJar` 또는 `cd user-service && ./gradlew clean bootJar`
- 빌드 결과물은 각 서비스의 `build/libs/<서비스명>.jar` 에 생성된다. (Dockerfile, DockerfileK8s, manifest.yml 이 이 경로를 사용한다)
- 기존 공통 모듈(egovframe-cloud-module-common)은 제거되었으며 필요한 클래스는 각 서비스에 포함되어 있다.

## 공통 개발/실행 방법
각 서비스별 README를 참고하거나, 루트 README를 참고하세요.
