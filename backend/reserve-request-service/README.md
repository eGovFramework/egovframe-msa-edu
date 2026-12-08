# Reserve Request Service

예약 요청 관련 기능을 담당하는 서비스입니다.

## 실행 방법
서비스별 README 또는 루트 README를 참고하세요.

### Docker로 실행하기
```bash
./gradlew clean bootJar   # build/libs/reserve-request-service.jar 생성 (Dockerfile 이 build/libs/*.jar 를 복사한다)
docker build -t egovframe/msa-reserve-request-service .
```
이 서비스는 `server.port: 0`(랜덤 포트)으로 기동하여 Eureka 에 등록되고 API Gateway(`/reserve-request-service/**`)를 통해 호출되므로 호스트 포트를 매핑하지 않습니다.
Config 서버, Eureka, RabbitMQ, MySQL 등이 필요하므로 `docker-compose/app/docker-compose.yml` 로 함께 실행하는 것을 권장합니다. 설정에 따라 포트와 환경변수는 변경될 수 있습니다.

## 예약 신청 입력 검증

`POST /api/v1/requests/evaluates`와 `POST /api/v1/requests`는
`reserveItemId`, `reservePurposeContent`, `userContactNo`, `userEmail`의 누락 또는
`null`을 저장·메시지 발행 전에 거부합니다. 기존 `@NotNull` 범위만 적용하며 빈 문자열,
이메일 형식, 수량에 대한 새 규칙은 추가하지 않습니다.

`userId`는 요청에서 생략할 수 있습니다. 서비스는 요청에 전달된 값과 관계없이 인증된
사용자로 예약 소유자를 설정합니다. `ClientInput` 검증 그룹은 클라이언트 필드만 검사하며,
기본 검증 그룹의 `userId` 필수 제약은 유지합니다. 교육 예약도 같은 입력 검증 후
`saveForEvent` → `create` 경로로 소유자를 설정합니다.

잘못된 입력은 서비스의 reactive 예외 advice가 HTTP 400, 코드 `E001`,
`errors[].field`를 포함한 공통 오류 응답으로 반환합니다.

아래 테스트는 외부 DB·RabbitMQ 없이 실제 임의 포트 WebFlux HTTP 동작과 소유자 설정을 검증합니다.
테스트용 최소 애플리케이션이라 advice 를 직접 import 하며, 서비스의 advice 스캔 등록은
`ReactiveErrorResponseTest`가 검증합니다.

```bash
bash gradlew test --tests '*ReserveRequestValidationHttpTest' --no-daemon
```
