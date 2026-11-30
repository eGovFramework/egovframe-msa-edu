# Discovery Service

이 서비스는 마이크로서비스들의 서비스 디스커버리를 담당합니다.

- Eureka 등 서비스 레지스트리 역할을 합니다.

## 실행 방법
서비스별 README 또는 루트 README를 참고하세요.

### Docker로 실행하기
```bash
./gradlew clean bootJar   # build/libs/discovery.jar 생성 (Dockerfile 이 build/libs/*.jar 를 복사한다)
docker build -t egovframe/msa-discovery .
docker run -d -p 8761:8761 --name discovery egovframe/msa-discovery
```
Eureka 대시보드(http://localhost:8761)는 `application.yml` 의 `spring.security.user`(기본 admin / admin) 계정으로 접속합니다.
설정에 따라 포트와 환경변수는 변경될 수 있습니다.
