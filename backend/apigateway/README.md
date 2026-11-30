# API Gateway

이 서비스는 egovframe-msa-edu 프로젝트의 API Gateway 역할을 합니다.

- 외부 요청을 각 마이크로서비스로 라우팅합니다.
- 인증, 로깅, 공통 필터 등을 처리합니다.

## 실행 방법
서비스별 README 또는 루트 README를 참고하세요.

### Docker로 실행하기
```bash
./gradlew clean bootJar   # build/libs/apigateway.jar 생성 (Dockerfile 이 build/libs/*.jar 를 복사한다)
docker build -t egovframe/msa-apigateway .
docker run -d -p 8000:8000 --name apigateway egovframe/msa-apigateway
```
API Gateway 는 8000 포트로 기동하며 Config 서버(8888)와 Eureka(8761)가 먼저 구동되어 있어야 합니다.
전체 구성은 `docker-compose/app/docker-compose.yml` 을 참고하세요. 설정에 따라 포트와 환경변수는 변경될 수 있습니다.
