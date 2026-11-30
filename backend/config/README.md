# Config

Spring Cloud Config 서버(`config-service`, 포트 8888)입니다. 각 서비스의 설정(yml)을 통합 관리하여 제공합니다.

- `native` 프로파일(파일 저장소)로 동작하며, `src/main/resources/application.yml` 의 `spring.cloud.config.server.native.search-locations`(기본 `file:./config`, 실행 디렉토리 기준) 위치의 yml 을 제공합니다.
- 서비스 설정 파일 원본은 프로젝트 루트의 `/config` 디렉토리입니다. (`application.yml` 공통 설정, `<서비스명>.yml`, 테스트용 `<서비스명>-test.yml`)
  이 디렉토리의 `config/` 는 Config 서버를 `backend/config` 에서 실행할 때 사용하는 사본이므로, 루트 `/config` 를 수정한 경우 함께 맞춰야 합니다.
- Docker 이미지는 작업 디렉토리 `/usr/app` 기준 `./config`(= `/usr/app/config`)를 읽으며, `docker-compose/app/docker-compose.yml` 은 `${HOME}/workspace.edu/egovframe-msa-edu/config` 를 이 경로에 마운트합니다.
- RabbitMQ(`rabbitmq.hostname`, 기본 localhost:5672)를 사용합니다.

## 참고
각 서비스는 `bootstrap.yml` 의 `spring.cloud.config.uri`(기본 http://localhost:8888)로 이 설정을 참조합니다.

## 자격증명 환경 변수 오버라이드
DB·Eureka 접속 자격증명은 설정 파일에 평문으로 두지 않고 환경 변수로 주입할 수 있습니다.
값을 지정하지 않으면 기존 로컬 개발용 기본값(`msaportal`, `admin`)이 그대로 사용되므로 기존 구동 방식에는 영향이 없습니다.

| 환경 변수 | 적용 대상 | 기본값 |
|---|---|---|
| `DB_USERNAME` | 각 서비스 datasource/r2dbc 사용자 | `msaportal` |
| `DB_PASSWORD` | 각 서비스 datasource/r2dbc 비밀번호 | `msaportal` |
| `EUREKA_USERNAME` | Eureka 클라이언트 접속 사용자 | `admin` |
| `EUREKA_PASSWORD` | Eureka 클라이언트 접속 비밀번호 | `admin` |

위 변수는 루트 `/config` 의 yml(`application.yml`, `<서비스명>.yml`)에서 `${DB_USERNAME:msaportal}` 형식으로 참조합니다.
`EUREKA_USERNAME`/`EUREKA_PASSWORD` 는 클라이언트 측 값이며, Eureka 서버 계정은 `backend/discovery/src/main/resources/application.yml` 의 `spring.security.user`(기본 admin / admin)에 있으므로 함께 변경해야 합니다.

운영 환경에서는 컨테이너/배포 환경 변수로 위 값을 주입하여 평문 자격증명 노출을 피하는 것을 권장합니다.
