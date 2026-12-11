# MSA 템플릿 (교육용)

[![eGovFrame](https://img.shields.io/badge/eGovFrame-5.1.0-134F8C?labelColor=white&logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNzMuMjgyIDE3My4yODIiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNzMuMjgyIDg2LjY1YzAgNDcuODQ0LTM4Ljc5NCA4Ni42MzItODYuNjQ2IDg2LjYzMkMzOC43OTkgMTczLjI4MiAwIDEzNC40OTQgMCA4Ni42NSAwIDM4Ljc4OCAzOC43OTkgMCA4Ni42MzYgMGM0Ny44NTIgMCA4Ni42NDYgMzguNzg4IDg2LjY0NiA4Ni42NSIvPjxwYXRoIGZpbGw9IiMwMDM3NjQiIGQ9Ik0xMjcuMzg5IDgwLjU5OGMtMTMuNzkxLTkuMzY1LTMxLjQzOS01LjU0Mi00MC43MTcgOC41MzMtNy43MiAxMS43NjctMTkuNDA1IDEzLjIzNS0yMy45MDYgMTMuMjM1LTE0Ljc1MSAwLTI0LjgyNC0xMC4zNjctMjcuODE4LTIxLjA5NWgtLjAxYy0uMDM5LS4xMDgtLjA1OS0uMi0uMDktLjMwNy0uMDI1LS4xMi0uMDU2LS4yMzMtLjA4OS0uMzY2LTEuMTc3LTQuNDY3LTEuNDY3LTYuNjA5LTEuNDY3LTExLjM2OCAwLTI1LjY1IDI2LjMyMS01NC4yMTMgNjQuMjE1LTU0LjIxMyAzOC44MjkgMCA2MS4wNSAyOS41NDUgNjYuNzggNDUuOTc5LS4xMDctLjI5NS0uMjA5LS41ODEtLjI5MS0uODc3LTExLjAxNS0zMi4xMjUtNDEuNDc0LTU1LjIxNi03Ny4zNTctNTUuMjE2LTQ1LjEzIDAtODEuNzI5IDM2LjU5LTgxLjcyOSA4MS43MzkgMCA0MC4zNTEgMjkuMTA4IDc0Ljg5MSA2OS40NzkgNzQuODkxIDMyLjE5NyAwIDUzLjg0Mi0xOC4wNTIgNjMuNzU3LTQyLjkzIDUuNDUtMTMuNjE0IDEuNTk1LTI5LjYwNS0xMC43NTctMzguMDA1Ii8%2BPHBhdGggZmlsbD0iI2U0MDMyZSIgZD0iTTE2NC43ODggNjIuNTg5Yy00Ljc3Ny0xNi4wMjYtMjcuMTUzLTQ3LjU3MS02Ny4yODItNDcuNTcxLTM3Ljg5NCAwLTY0LjIxNCAyOC41NjMtNjQuMjE0IDU0LjIxMiAwIDQuNzU5LjI5IDYuOTAxIDEuNDY2IDExLjM2OC0uNDg5LTEuOTUxLS43NC0zLjkwOC0uNzQtNS44MjMgMC0yNi43MjEgMjYuNzQxLTQ1LjIyNyA1NC4yNDgtNDUuMjI3IDM3LjIxOCAwIDY3LjM4OCAzMC4xNzQgNjcuMzg4IDY3LjM5IDAgMjkuMTczLTE2Ljc4NSA1NC40MzctNDEuMTc5IDY2LjU2NXYuMDIzYzMxLjQ1NS0xMS4zOTEgNTMuOTA4LTQxLjUxMiA1My45MDgtNzYuODg0IDAtOC4zNzgtMS4xMjctMTUuNzU5LTMuNTk1LTI0LjA1MyIvPjwvc3ZnPg%3D%3D)](https://www.egovframe.go.kr)
[![Spring](https://img.shields.io/badge/Spring_Boot-3.5.16-F2F4F9?logo=spring-boot)](https://spring.io/projects/spring-boot)
[![Gradle](https://img.shields.io/badge/Gradle-8.14-02303A.svg?logo=Gradle&logoColor=white)](https://gradle.org/)
[![React](https://img.shields.io/badge/react-19.3.0-%2320232a.svg?logo=react&logoColor=%2361DAFB)](https://react.dev/)
[![NextJS](https://img.shields.io/badge/Next-16.4.3-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![NodeJS](https://img.shields.io/badge/node.js-24.22+-6DA55F?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?logo=docker&logoColor=white)](https://www.docker.com/)
[![Kubernetes](https://img.shields.io/badge/kubernetes-%23326ce5.svg?logo=kubernetes&logoColor=white)](https://kubernetes.io/)
[![Java](https://img.shields.io/badge/Java-17-007396?logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Cloud](https://img.shields.io/badge/Spring%20Cloud-2025.0.3-6DB33F?logo=spring&logoColor=white)](https://spring.io/projects/spring-cloud)

'클라우드 네이티브 기반 행정·공공 서비스 확산 지원(2021)' 사업의 일환으로 제작된 MSA(Microservices Architecture) 템플릿의 교육 소스코드이다.

## 디렉토리 구조

```
├─backend
│  ├─apigateway
│  ├─board-service
│  ├─config
│  ├─discovery
│  ├─portal-service
│  ├─reserve-check-service
│  ├─reserve-item-service
│  ├─reserve-request-service
│  └─user-service
├─config
├─docker-compose
│  ├─app
│  │  ├─mesh
│  │  └─service
│  ├─elk
│  │  ├─kibana
│  │  │  └─config
│  │  └─logstash
│  │      ├─config
│  │      └─pipeline
│  ├─mysql
│  │  └─init
│  ├─opensearch
│  │  └─logstash
│  │      ├─config
│  │      └─pipeline
│  ├─rabbitmq
│  └─zipkin
├─frontend
│  ├─admin
│  │  ├─public
│  │  │  ├─images
│  │  │  └─locales
│  │  ├─server
│  │  ├─src
│  │  │  ├─@types
│  │  │  ├─components
│  │  │  ├─constants
│  │  │  ├─hooks
│  │  │  ├─libs
│  │  │  ├─pages
│  │  │  ├─service
│  │  │  ├─stores
│  │  │  ├─styles
│  │  │  └─utils
│  │  └─test
│  ├─portal
│  │  ├─public
│  │  │  ├─locales
│  │  │  └─styles
│  │  ├─src
│  │  │  ├─@types
│  │  │  ├─components
│  │  │  ├─constants
│  │  │  ├─hooks
│  │  │  ├─libs
│  │  │  │  └─Storage
│  │  │  ├─pages
│  │  │  ├─service
│  │  │  ├─stores
│  │  │  ├─styles
│  │  │  └─utils
│  │  └─test
│  └─practice-image
└─k8s
    ├─applications
    │  ├─backend
    │  │  ├─apigateway
    │  │  │  └─ingress
    │  │  ├─board-service
    │  │  ├─config
    │  │  ├─discovery
    │  │  │  └─ingress
    │  │  ├─portal-service
    │  │  ├─reserve-check-service
    │  │  ├─reserve-item-service
    │  │  ├─reserve-request-service
    │  │  └─user-service
    │  └─frontend
    │      ├─admin
    │      │  └─ingress
    │      └─portal
    │          └─ingress
    ├─environments
    │  ├─configmaps
    │  ├─databases
    │  │  └─mysql
    │  │      └─init
    │  ├─jenkins
    │  │  └─ingress
    │  ├─logging
    │  │  └─elk
    │  │      ├─elasticsearch
    │  │      ├─kibana
    │  │      │  └─ingress
    │  │      └─logstash
    │  ├─nfs
    │  ├─rabbitmq
    │  │  └─ingress
    │  ├─vagrant
    │  └─zipkin
    │      └─ingress
    └─storage
        ├─nfs
        └─openstack
```

### 디렉토리 설명

- `/backend`: Spring Boot를 기반으로 백앤드에 올려지는 서비스들
- `/backend/apigateway`: Microservice에 대한 API 관리 및 모니터링 서비스
- `/backend/board-service`: 게시판 서비스 (게시판, 게시물, 첨부파일 관리)
- `/backend/config`: 별도의 통합된 설정 관리 서비스 제공을 통해 환경 독립적 서비스 제공
- `/backend/discovery`: 마이크로서비스들을 등록하여 관리하고 요청 시 해당 서비스를 찾아 호출
- `/backend/user-service`: 사용자 서비스 (로그인, 회원가입, 비밀번호 찾기, 관리자)
- `/backend/portal-service`: 포털 공통 서비스 (메뉴, 코드, 컨텐츠, 권한, 인가, 배너, 첨부파일 관리)
- `/backend/reserve-check-service`: 예약 확인 서비스
- `/backend/reserve-item-service`: 예약 물품 서비스
- `/backend/reserve-request-service`: 예약 신청 서비스
- `/config`: backend 의 config 서버에서 사용하는 설정 yaml 파일 모음 폴더
- `/docker-compose`: Docker에 여러 컨테이너의 실행을 관리하는 yaml 구성 파일들
- `/frontend/admin`: Next.js + Typescript + Material UI 활용한 Admin Dashboard.
- `/frontend/portal`: Next.js + Typescript 활용한 React 기반 프론트엔드.
- `/frontend/practice-image`: 배너 이미지
- `/k8s`: Kubernetes 환경 배포를 위한 Resource 템플릿 yaml 파일
- `/k8s/applications`: Backend와 Frontend 애플리케이션의 k8s Resource 템플릿 yaml 파일
- `/k8s/environments/configmaps`: Pods에서 사용하는 환경변수로서 Key-Value 쌍의 형태로 저장된 객체 정의
- `/k8s/environments/databases`: MySQL 관련 객체 정의
- `/k8s/environments/jenkins`: Jenkins 관련 객체 정의
- `/k8s/environments/logging`: Centralized Logging을 위한 ELK 관련 객체 정의
- `/k8s/environments/nfs`: NFS 노드 볼륨 구성
- `/k8s/environments/rabbitmq`: Message Broker 관련 객체 정의
- `/k8s/storage`: 애플리케이션이 사용할 스토리지(NFS 또는 Openstack Cinder)의 PersistentVolumeClaim 정의 (`k8s/environments` 를 base 로 포함)
- `/k8s/environments/vagrant`: 가상화 소프트웨어 개발환경의 생성을 쉽게 구성하도록 하는 Vagrant 관련 정의
- `/k8s/environments/zipkin`: 분산 트랜잭션 추적을 위한 Zipkin 관련 정의

## 백앤드 구동 방법

백엔드는 **Gradle** 로 빌드하며, 모든 서비스는
`org.egovframe.boot:egovframe-boot-starter-parent:5.1.0` (Spring Boot 3.5.16 · Spring Cloud 2025.0.3 · 표준프레임워크 실행환경 5.1.0)을 BOM 으로 import 하여 의존성 버전을 관리한다.
공통 라이브러리(egovframe-cloud-module-common)는 제거되었고, 필요한 클래스는 각 서비스 템플릿 안에 포함되어 있다. (상세 내역 : [msaedu-5.1.0.md](msaedu-5.1.0.md))

- JDK 17 이상이 필요하다. Gradle 은 각 서비스 및 backend 디렉토리의 Gradle Wrapper(`gradlew`, Gradle 8.14.3)를 사용한다.
- 명령행 빌드 : `cd backend && ./gradlew clean build` (테스트 제외 : `-x test`, 단일 서비스 : `./gradlew :user-service:bootJar` 또는 `cd backend/user-service && ./gradlew clean bootJar`)
- 빌드 결과물은 각 서비스의 `build/libs/<서비스명>.jar` 에 생성된다.
- 개발환경 Eclipse IDE 를 실행한다.
- Eclipse IDE 메뉴에서 File>Import… 를 클릭한다.
- Import 창이 열리면 Gradle>Existing Gradle Project 를 선택하고 Next 버튼을 클릭한다.
- Root Directory 에서 ${home}/workspace.edu/egovframe-msa-edu/backend 를 선택하면 아래 프로젝트가 표시된다. 필요한 프로젝트를 선택하고 Finish 버튼을 클릭한다. (소규모는 1-6, 대규모는 1-9)

1. config
2. discovery
3. apigateway
4. user-service
5. portal-service
6. board-service
7. reserve-check-service
8. reserve-item-service
9. reserve-request-service

- board-service, portal-service, user-service 의 QueryDSL Q클래스는 Gradle 컴파일(`compileJava`) 시 annotation processor 로
  `build/generated/sources/annotationProcessor/java/main` 에 생성된다.
  Eclipse(Buildship)는 annotation processor 를 실행하지 않으므로, 세 서비스의 `build.gradle` 에 `eclipse` 플러그인을 적용하여
  Gradle 동기화 시 `compileJava` 로 Q클래스를 생성하고 생성 경로를 소스 폴더로 등록한다.
  (Eclipse 에서 Q클래스 오류가 보이면 프로젝트 우클릭 > Gradle > Refresh Gradle Project 를 실행한다. 엔티티를 수정한 경우에도 동일하게 실행한다.)

(ELK 설정, Config 설정, OAuth 2.0 설정, API 호출 및 JUnit 테스트 관련해서는 [02.MSA템플릿 백엔드구성 및 실습.pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084631/02.MSA._.pdf) 파일을 참조한다.)

- 구동 순서는 config(8888) → discovery(8761) → apigateway(8000) → 업무 서비스이며, 업무 서비스는 `server.port: 0`(랜덤 포트)으로 기동하여 Eureka 에 등록되고 API Gateway 를 통해 호출된다.
- 서비스는 MySQL, RabbitMQ, Zipkin 이 필요하다. `docker-compose/mysql`, `docker-compose/rabbitmq`, `docker-compose/zipkin` 에서 `docker compose up -d` 로 실행할 수 있다.
  (루트의 `docker-compose-up.bat`/`-start.bat`/`-stop.bat`/`-down.bat` 은 `docker-compose` 아래 모든 구성(app, elk, mysql, opensearch, rabbitmq, zipkin)을 일괄 처리한다. 단, elk 와 opensearch 는 같은 포트(9200, 5001, 5601)를 사용하여 함께 올리면 충돌하므로 둘 중 하나만 개별 실행하는 것을 권장한다.)
- Windows 일괄 빌드용 배치파일 : `backend-clean-build.bat`, `backend-clean-build-x-test.bat`, `backend-clean-bootJar.bat` (파일 안의 `JAVA_HOME` 경로를 환경에 맞게 수정한다)

## 프론트앤드 구동 방법

```
node : 24.22 이상 (LTS, `.nvmrc` : 24.22.2)
npm : 11 이상
Visual Studio Code : latest
```

(5.1.0 프론트엔드 주요 버전 : Node.js 24 · Next.js 16.4 · React 19.3 · MUI 9.5 · MUI X 9.15 · TypeScript 6.0 · Jotai 3 · SWR 2 · CKEditor 5 v49)

- https://nodejs.org/en/download 에서 다운로드 후 설치하고 버전을 확인한다.

```
node -v
npm -v
```

- Visual Studio Code 에서 frontend/admin 폴더를 연다.
- Terminal 에서 다음을 실행한다.

```
npm install
npm run dev
```

- admin 은 기본 http://localhost:3000 으로 실행된다. (`PORT` 환경변수로 변경, `.env.local.sample` 참조) portal 은 `frontend/portal/.env.local` 설정에 따라 http://localhost:3001 로 실행된다.
- 프론트엔드는 API Gateway(`SERVER_API_URL`, 기본값 http://localhost:8000)를 호출하므로 백엔드 서비스가 먼저 구동되어 있어야 한다.
- 로그인 화면에서 email 란에 '1@gmail.com', password 란에 'test1234!' 입력 후 로그인한다.

(기타 상세한 내용은 [03.MSA템플릿 프론트엔드구성 및 실습.pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084632/03.MSA._.pdf) 파일을 참조한다.)

## 참조 화면

![Microservices Architecture](./images/msa.png)
![Authentication/Authorization-JWT](./images/jwt.png)
![Frontend](./images/frontend.png)
![Login](./images/login.png)
![Admin](./images/admin.png)

## 교육 교재

- [01.MSA템플릿 개요 및 개발환경 실습.pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084628/01.MSA._._.pdf)
- [01.MSA템플릿 개요 및 개발환경 이론.pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084629/01.MSA._._.pdf)
- [02.MSA템플릿 백엔드구성 및 실습.pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084631/02.MSA._.pdf)
- [03.MSA템플릿 프론트엔드구성 및 실습.pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084632/03.MSA._.pdf)
- [04.MSA템플릿 이벤트스트림구성 및 실습.pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084633/04.MSA._.pdf)

## 보안 주의사항

> [!WARNING]
> 이 저장소는 MSA 를 배우기 위한 **교육용 소스코드**이므로 **운영 서비스의 샘플이나 템플릿으로 사용하지 않는다.**
>
> 실습하기 쉽도록 Actuator 와 API 문서(Swagger)를 인증 없이 열어 두었고, 계정, 비밀번호, JWT 서명키도 저장소에 그대로 공개되어 있다. 이 소스코드를 참고하여 운영 서버에 배포한다면 공개된 비밀값을 모두 바꾸고, 아래 두 가지를 반드시 적용한다.
>
> Config 서버(8888 포트)는 인증 없이 JWT 서명키를 포함한 전체 설정을 내주므로 외부에 공개하지 않는다.

### 1. Actuator 끄기

Actuator 는 서버의 상태, 설정값, 메모리 내용 등을 보여 주는 Spring Boot 의 관리 기능이다. 외부에서 접근할 수 있으면 비밀번호와 키가 유출되거나 서버 설정이 바뀔 수 있다.

아래 프로젝트의 `src/main/resources/application.yml` 에 있는 `management` 설정을 다음과 같이 바꾸어, 헬스체크에 쓰는 `health` 만 남기고 모두 끈다. discovery 는 따로 설정하지 않아도 `health` 만 공개한다.

- `backend/apigateway`, `backend/config`
- `backend/user-service` 등 이름이 `-service` 로 끝나는 6개 프로젝트

```yaml
management:
  endpoints:
    access:
      default: read-only   # 설정을 바꾸는 기능은 막는다
    jmx:
      exposure:
        exclude: "*"       # JMX 로도 공개하지 않는다
    web:
      exposure:
        include: health    # health 만 공개한다 (기존: health, info)
  endpoint:
    health:
      show-details: never  # 상태(UP, DOWN)만 보여 준다
```

- `include` 에 `"*"`(전체)를 넣거나 `env`, `heapdump` 등을 추가하지 않는다. `heapdump` 는 서버 메모리를 통째로 내려받게 하므로 그 안의 비밀번호와 키가 함께 유출된다.
- `health` 는 Docker Compose 와 Kubernetes 의 헬스체크가 사용하므로 끄지 않는다.
- 적용 후 외부에서 `https://<API Gateway 주소>/actuator/info` 와 `https://<API Gateway 주소>/user-service/actuator/info` 에 접속했을 때 내용 대신 오류(`404`, `401`, `403` 등)가 나오면 정상이다.

### 2. Swagger(API 문서) 끄기

Swagger 는 모든 API 의 주소와 호출 방법을 보여 주는 문서 화면이다. 운영 서버에서 열려 있으면 공격할 API 목록을 공격자에게 알려 주는 것과 같다.

아래 파일의 `springdoc` 설정에서 `enabled` 를 모두 `false` 로 바꾼다.

- API Gateway: `backend/apigateway/src/main/resources/application.yml`
- `-service` 로 끝나는 6개 서비스: Config 서버가 읽는 `config/` 폴더의 `user-service.yml` 등 6개 파일 (`backend/config/config/` 에도 같은 파일이 있으므로 함께 바꾼다)

```yaml
springdoc:
  api-docs:
    enabled: false   # API 문서(/v3/api-docs)를 끈다
  swagger-ui:
    enabled: false   # Swagger 화면(/swagger-ui.html)을 끈다
```

- Swagger 가 필요하면 운영 서버가 아닌 개발 서버에서만 켠다.
- 적용 후 외부에서 `https://<API Gateway 주소>/swagger-ui.html` 과 `https://<API Gateway 주소>/user-service/v3/api-docs` 에 접속했을 때 오류가 나오면 정상이다.
