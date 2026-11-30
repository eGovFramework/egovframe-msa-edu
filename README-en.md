# MSA templates (for training)

[![eGovFrame](https://img.shields.io/badge/eGovFrame-4.3.2-134F8C?labelColor=white&logo=data:image/svg%2Bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxNzMuMjgyIDE3My4yODIiPjxwYXRoIGZpbGw9IiNmZmYiIGQ9Ik0xNzMuMjgyIDg2LjY1YzAgNDcuODQ0LTM4Ljc5NCA4Ni42MzItODYuNjQ2IDg2LjYzMkMzOC43OTkgMTczLjI4MiAwIDEzNC40OTQgMCA4Ni42NSAwIDM4Ljc4OCAzOC43OTkgMCA4Ni42MzYgMGM0Ny44NTIgMCA4Ni42NDYgMzguNzg4IDg2LjY0NiA4Ni42NSIvPjxwYXRoIGZpbGw9IiMwMDM3NjQiIGQ9Ik0xMjcuMzg5IDgwLjU5OGMtMTMuNzkxLTkuMzY1LTMxLjQzOS01LjU0Mi00MC43MTcgOC41MzMtNy43MiAxMS43NjctMTkuNDA1IDEzLjIzNS0yMy45MDYgMTMuMjM1LTE0Ljc1MSAwLTI0LjgyNC0xMC4zNjctMjcuODE4LTIxLjA5NWgtLjAxYy0uMDM5LS4xMDgtLjA1OS0uMi0uMDktLjMwNy0uMDI1LS4xMi0uMDU2LS4yMzMtLjA4OS0uMzY2LTEuMTc3LTQuNDY3LTEuNDY3LTYuNjA5LTEuNDY3LTExLjM2OCAwLTI1LjY1IDI2LjMyMS01NC4yMTMgNjQuMjE1LTU0LjIxMyAzOC44MjkgMCA2MS4wNSAyOS41NDUgNjYuNzggNDUuOTc5LS4xMDctLjI5NS0uMjA5LS41ODEtLjI5MS0uODc3LTExLjAxNS0zMi4xMjUtNDEuNDc0LTU1LjIxNi03Ny4zNTctNTUuMjE2LTQ1LjEzIDAtODEuNzI5IDM2LjU5LTgxLjcyOSA4MS43MzkgMCA0MC4zNTEgMjkuMTA4IDc0Ljg5MSA2OS40NzkgNzQuODkxIDMyLjE5NyAwIDUzLjg0Mi0xOC4wNTIgNjMuNzU3LTQyLjkzIDUuNDUtMTMuNjE0IDEuNTk1LTI5LjYwNS0xMC43NTctMzguMDA1Ii8%2BPHBhdGggZmlsbD0iI2U0MDMyZSIgZD0iTTE2NC43ODggNjIuNTg5Yy00Ljc3Ny0xNi4wMjYtMjcuMTUzLTQ3LjU3MS02Ny4yODItNDcuNTcxLTM3Ljg5NCAwLTY0LjIxNCAyOC41NjMtNjQuMjE0IDU0LjIxMiAwIDQuNzU5LjI5IDYuOTAxIDEuNDY2IDExLjM2OC0uNDg5LTEuOTUxLS43NC0zLjkwOC0uNzQtNS44MjMgMC0yNi43MjEgMjYuNzQxLTQ1LjIyNyA1NC4yNDgtNDUuMjI3IDM3LjIxOCAwIDY3LjM4OCAzMC4xNzQgNjcuMzg4IDY3LjM5IDAgMjkuMTczLTE2Ljc4NSA1NC40MzctNDEuMTc5IDY2LjU2NXYuMDIzYzMxLjQ1NS0xMS4zOTEgNTMuOTA4LTQxLjUxMiA1My45MDgtNzYuODg0IDAtOC4zNzgtMS4xMjctMTUuNzU5LTMuNTk1LTI0LjA1MyIvPjwvc3ZnPg%3D%3D)](https://www.egovframe.go.kr)
[![Spring](https://img.shields.io/badge/Spring_Boot-2.7.18-F2F4F9?logo=spring-boot)](https://spring.io/projects/spring-boot)
[![Gradle](https://img.shields.io/badge/Gradle-8.14-02303A.svg?logo=Gradle&logoColor=white)](https://gradle.org/)
[![React](https://img.shields.io/badge/react-19.3.0-%2320232a.svg?logo=react&logoColor=%2361DAFB)](https://react.dev/)
[![NextJS](https://img.shields.io/badge/Next-16.4.3-black?logo=next.js&logoColor=white)](https://nextjs.org/)
[![NodeJS](https://img.shields.io/badge/node.js-24.22+-6DA55F?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Docker](https://img.shields.io/badge/docker-%230db7ed.svg?logo=docker&logoColor=white)](https://www.docker.com/)
[![Kubernetes](https://img.shields.io/badge/kubernetes-%23326ce5.svg?logo=kubernetes&logoColor=white)](https://kubernetes.io/)
[![Java](https://img.shields.io/badge/Java-1.8-007396?logo=openjdk&logoColor=white)](https://openjdk.org/)
[![Spring Cloud](https://img.shields.io/badge/Spring%20Cloud-2021.0.9-6DB33F?logo=spring&logoColor=white)](https://spring.io/projects/spring-cloud)

This is the training source code for the Microservices Architecture (MSA) template created as part of the "Supporting the Spread of Cloud-Native Administrative and Public Services (2021)" project.

## Directory structure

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

### Contents

- `/backend`: Services on the backend based on Spring Boot
- `/backend/apigateway`: API management and monitoring service for microservices (service mesh)
- `/backend/board-service`: Bulletin Board Service (Manage boards, posts, and attachments)
- `/backend/config`: Provide environment-independent services by offering separate, unified configuration management services (service mesh)
- `/backend/discovery`: Register and manage microservices and find and invoke them on demand (service mesh)
- `/backend/user-service`: User services (login, sign up, forgot password, admin)
- `/backend/portal-service`: Portal common services (menu, code, content, permissions, authorizations, banners, attachment management)
- `/backend/reserve-check-service`: Reservation Confirmation Service (non-blocking)
- `/backend/reserve-item-service`: Reserved Item Service (non-blocking)
- `/backend/reserve-request-service`: Reservation Request Service (non-blocking)
- `/config`: A folder containing a collection of configuration YAML files used by the CONFIG server in the backend.
- `/docker-compose`: YAML configuration files to manage the running of multiple containers in Docker
- `/frontend/admin`: Admin Dashboard built with Next.js + Typescript + Material UI.
- `/frontend/portal`: React based frontend built with Next.js + Typescript.
- `/frontend/practice-image`: Banner images
- `/k8s`: Resource template yaml file for deploying to a Kubernetes environment
- `/k8s/applications`: K8s Resource template yaml files for the backend and frontend applications
- `/k8s/environments/configmaps`: objects stored as key-value pairs as environment variables used by Pods.
- `/k8s/environments/databases`: MySQL-related objects
- `/k8s/environments/jenkins`: Jenkins-related objects
- `/k8s/environments/logging`: ELK-specific objects for Centralized Logging
- `/k8s/environments/nfs`: NFS Node Volumes Configuration
- `/k8s/environments/rabbitmq`: Message Broker-related objects
- `/k8s/storage`: PersistentVolumeClaim objects for the application storage (NFS or Openstack Cinder; includes `k8s/environments` as a base)
- `/k8s/environments/vagrant`: Vagrant-specific definitions that make it easy to configure the creation of a virtualized software development environment
- `/k8s/environments/zipkin`: Zipkin-specific definitions for distributed transaction tracing

## How to run backend

The backend is built with **Gradle**. Every service imports
`org.egovframe.boot:org.egovframe.boot.starter.parent:4.3.2` (Spring Boot 2.7.18, Spring Cloud 2021.0.9, eGovFrame runtime 4.3.2) as a BOM for dependency management.
The shared library (egovframe-cloud-module-common) has been removed; the classes each service needs are now part of the service template. (Differences from 5.1.0: [Notes on 4.3.2](#notes-on-432); 5.1.0 upgrade log: [msaedu-5.1.0.md](msaedu-5.1.0.md), Korean)

- JDK 8 is required (source/target Java 1.8, Docker image `eclipse-temurin:8-jre-jammy`). Use the Gradle Wrapper (`gradlew`, Gradle 8.14.3) in the backend directory or in each service.
- Command line build: `cd backend && ./gradlew clean build` (skip tests: `-x test`, single service: `./gradlew :user-service:bootJar` or `cd backend/user-service && ./gradlew clean bootJar`)
- Build output is created at `build/libs/<service-name>.jar` of each service.
- In Eclipse, click File>Import..., select Gradle>Existing Gradle Project, choose `${home}/workspace.edu/egovframe-msa-edu/backend` as Root Directory and import the projects you need (small: 1-6, large: 1-9).

1. config
2. discovery
3. apigateway
4. user-service
5. portal-service
6. board-service
7. reserve-check-service
8. reserve-item-service
9. reserve-request-service

- QueryDSL Q-classes of board-service, portal-service and user-service are generated by the annotation processor into `build/generated/sources/annotationProcessor/java/main` during `compileJava` (run Gradle > Refresh Gradle Project in Eclipse if needed).

(For more information about ELK configuration, Config, OAuth 2.0 setup, API call and JUnit Test, please refer to [02.MSA template backend configuration and practice(KOR).pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084631/02.MSA._.pdf).)

- Start order: config (8888) → discovery (8761) → apigateway (8000) → business services. Business services start with `server.port: 0` (random port), register with Eureka and are called through the API Gateway.
- The services need MySQL, RabbitMQ and Zipkin. Run `docker compose up -d` in `docker-compose/mysql`, `docker-compose/rabbitmq` and `docker-compose/zipkin`.
  (The root `docker-compose-up.bat`/`-start.bat`/`-stop.bat`/`-down.bat` handle every setup under `docker-compose` (app, elk, mysql, opensearch, rabbitmq, zipkin). Note that elk and opensearch use the same ports (9200, 5001, 5601) and conflict when started together, so it is recommended to start only one of them individually.)
- Windows batch build files: `backend-clean-build.bat`, `backend-clean-build-x-test.bat`, `backend-clean-bootJar.bat` (adjust the `JAVA_HOME` path in each file).

## How to run frontend

```
node : 24.22 or later (LTS, `.nvmrc`: 24.22.2)
npm : 11 or later
Visual Studio Code : latest
```

(The frontend is the same as 5.1.0. Stack: Node.js 24, Next.js 16.4, React 19.3, MUI 9.5, MUI X 9.15, TypeScript 6.0, Jotai 3, SWR 2, CKEditor 5 v49)

- Download and install from https://nodejs.org/en/download and check the version.

```
node -v
npm -v
```

- In Visual Studio Code, open the frontend/admin folder.
- In a terminal, run the following

```
npm install
npm run dev
```

- admin runs on http://localhost:3000 by default (change it with the `PORT` environment variable, see `.env.local.sample`). portal runs on http://localhost:3001 according to `frontend/portal/.env.local`.
- The frontend calls the API Gateway (`SERVER_API_URL`, default http://localhost:8000), so the backend services must be running first.
- On the login screen, enter '1@gmail.com' in the email field and 'test1234!' in the password field to log in.

(For more information, please refer to [03.MSA template frontend configuration and practice(KOR).pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084632/03.MSA._.pdf).)

## Notes on 4.3.2

This template is the 5.1.0 MSA training template downgraded to eGovFrame 4.3.2 (Spring Boot 2.7, Java 8). Differences from 5.1.0:

| Item | 5.1.0 | 4.3.2 |
|------|-------|-------|
| Parent BOM | `org.egovframe.boot:egovframe-boot-starter-parent:5.1.0` | `org.egovframe.boot:org.egovframe.boot.starter.parent:4.3.2` |
| Spring Boot / Cloud / Java | 3.5.16 / 2025.0.3 / 17 | 2.7.18 / 2021.0.9 / 1.8 |
| eGovFrame runtime | `egovframe-rte-fdl-cmmn`, `egovframe-rte-psl-data-jpa` | `org.egovframe.rte.fdl.cmmn` (psl.data.jpa not used) |
| JPA audit entity | `BaseEntity` extends `EgovBaseEntity` | `BaseEntity` declares the audit fields itself (same columns) |
| Packages | `jakarta.*` | `javax.*` |
| Tracing | Micrometer Tracing (Brave) | Spring Cloud Sleuth + Zipkin |
| API Gateway | `spring-cloud-starter-gateway-server-webflux` | `spring-cloud-starter-gateway` (`spring.cloud.gateway.*`), plus `GatewayServerWebExchangeFirewall` for header-mutating filters |
| Main libraries | jjwt 0.13.0, springdoc 2.9.1, feign-reactor 4.2.1, r2dbc-mysql 1.4.3 | jjwt 0.11.5, springdoc 1.7.0, feign-reactor 3.2.11, r2dbc-mysql 0.9.7 |
| Hibernate dialect | `MySQLDialect` | `MySQL8Dialect` |

- The frontend (`frontend/admin`, `frontend/portal`), `docker-compose` and `k8s` are the same as 5.1.0.
- The root `/config` yml files differ only in a few Boot 2.7 test settings (`spring.sql.init.*` in `user-service-test.yml`, `spring.sql.init.mode: never` in `reserve-*-test.yml`).
- Each service uses `management.endpoints.enabled-by-default: true`, since Boot 2.7 has no `access.default` property.
- [msaedu-5.1.0.md](msaedu-5.1.0.md) is the 5.1.0 upgrade log; its backend sections (4-6) describe 5.1.0.

## Screenshots reference

![Microservices Architecture](./images/msa.png)
![Authentication/Authorization-JWT](./images/jwt.png)
![Frontend](./images/frontend.png)
![Login](./images/login.png)
![Admin](./images/admin.png)

## Training materials

Only available in Korean.
- [01.MSA template overview and development environment practice(KOR).pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084628/01.MSA._._.pdf)
- [01.MSA Template Overview and Development Environment Theory(KOR).pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084629/01.MSA._._.pdf)
- [02.MSA template backend configuration and practice(KOR).pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084631/02.MSA._.pdf)
- [03.MSA template frontend configuration and practice(KOR).pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084632/03.MSA._.pdf)
- [04.MSA template event stream configuration and practice(KOR).pdf](https://github.com/eGovFramework/egovframe-msa-edu/files/11084633/04.MSA._.pdf)