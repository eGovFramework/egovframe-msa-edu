# Getting Started

### Docker로 실행하기
```bash
./gradlew clean bootJar   # build/libs/user-service.jar 생성 (Dockerfile 이 build/libs/*.jar 를 복사한다)
docker build -t egovframe/msa-user-service .
```
이 서비스는 `server.port: 0`(랜덤 포트)으로 기동하여 Eureka 에 등록되고 API Gateway(`/user-service/**`)를 통해 호출되므로 호스트 포트를 매핑하지 않습니다.
Config 서버, Eureka, RabbitMQ, MySQL 등이 필요하므로 `docker-compose/app/docker-compose.yml` 로 함께 실행하는 것을 권장합니다. 설정에 따라 포트와 환경변수는 변경될 수 있습니다.

### OAUTH2 설정
> 각 사이트에서 애플리케이션 API 이용을 신청하여 Client ID를 발급 받아야 한다.<br/>
> 현재 구글, 네이버, 카카오를 지원한다.
- [Google](https://console.cloud.google.com)
- [Naver](https://developers.naver.com/apps/#/register?api=nvlogin)
- [Kakao](https://developers.kakao.com/product/kakaoLogin)

### application.yml
- `src/main/resources/application.yml` 의 `spring.security.oauth2.client` 에 google, naver, kakao 등록 정보가 이미 들어 있다.
- `client-id`, `client-secret` 의 임시 값(`google_client_id`, `naver_client_id`, `kakao_client_id` 등, `# TODO` 주석)을 발급받은 값으로 교체한다.
- 네이버·카카오는 Spring Security 가 기본 제공하지 않으므로 `provider` 항목(authorization-uri, token-uri, user-info-uri, user-name-attribute)도 함께 설정되어 있다.
```yaml
spring:
  security:
    oauth2:
      client:
        registration:
          google:
            client-id: google_client_id # TODO https://console.cloud.google.com
            client-secret: google_client_secret # TODO
            scope: profile,email
          naver:
            client-id: naver_client_id # TODO https://developers.naver.com/apps/#/register?api=nvlogin
            client-secret: naver_client_secret # TODO
            redirect-uri: "{baseUrl}/{action}/oauth2/code/{registrationId}"
            authorization-grant-type: authorization_code
            scope: name,email,profile_image
            client-name: Naver
          kakao:
            client-id: kakao_client_id # TODO https://developers.kakao.com/product/kakaoLogin
            client-secret: kakao_client_secret # TODO
            redirect-uri: "{baseUrl}/{action}/oauth2/code/{registrationId}"
            client-authentication-method: POST
            authorization-grant-type: authorization_code
            scope: profile_nickname, account_email
            client-name: Kakao
        provider:
          naver:
            authorization-uri: https://nid.naver.com/oauth2.0/authorize
            token-uri: https://nid.naver.com/oauth2.0/token
            user-info-uri: https://openapi.naver.com/v1/nid/me
            # 네이버는 회원 조회 응답이 response 하위에 있으므로 response 를 user_name 으로 지정하고, 이후 자바 코드에서 response 의 id 를 사용한다.
            user-name-attribute: response
          kakao:
            authorization-uri: https://kauth.kakao.com/oauth/authorize
            token-uri: https://kauth.kakao.com/oauth/token
            user-info-uri: https://kapi.kakao.com/v2/user/me
            user-name-attribute: id
```
- 프론트엔드(portal)의 소셜 로그인 설정은 `frontend/portal/README.md` 를 참고한다.
