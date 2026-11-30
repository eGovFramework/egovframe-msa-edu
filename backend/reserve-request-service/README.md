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
