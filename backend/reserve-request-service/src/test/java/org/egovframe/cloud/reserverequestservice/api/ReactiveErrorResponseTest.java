package org.egovframe.cloud.reserverequestservice.api;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;

import org.egovframe.cloud.common.exception.EntityNotFoundException;
import org.egovframe.cloud.reserverequestservice.ReserveRequestServiceApplication;
import org.egovframe.cloud.reserverequestservice.service.ReserveService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.reactive.server.WebTestClient;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import reactor.core.publisher.Mono;

// 같은 패키지의 ReserveRequestValidationHttpTest.HttpApplication(@SpringBootConfiguration)이 아니라
// 실제 서비스 애플리케이션(보안·advice 스캔 포함)을 띄우도록 명시한다.
@SpringBootTest(classes = ReserveRequestServiceApplication.class,
        webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = {
        "spring.main.web-application-type=reactive",
        "spring.cloud.config.enabled=false", "spring.cloud.discovery.enabled=false",
        "eureka.client.enabled=false", "spring.cloud.bus.enabled=false",
        "spring.cloud.stream.function.autodetect=false", "spring.cloud.function.definition=",
        "spring.rabbitmq.listener.simple.auto-startup=false",
        "spring.r2dbc.url=r2dbc:h2:mem:///advicerequest;DB_CLOSE_DELAY=-1",
        "messages.directory=build/messages", "token.secret=synthetic-advice-test-only",
        "management.tracing.enabled=false", "spring.sql.init.mode=never"
})
class ReactiveErrorResponseTest {

    // ReserveSaveRequestDto.ClientInput 검증(#317)을 통과하는 최소 입력. 서비스 단계의 오류 응답을 확인하기 위해 쓴다.
    private static final String VALID_CLIENT_INPUT = "{\"reserveItemId\":1,\"reservePurposeContent\":\"synthetic\","
            + "\"userContactNo\":\"010-0000-0000\",\"userEmail\":\"advice@example.com\"}";

    @Autowired
    private WebTestClient client;

    // MessageListenerContainerFactory 가 요구하는 RabbitMQ 연결은 이 응답 규격 테스트와 무관하므로 목으로 둔다.
    @MockitoBean
    private org.springframework.amqp.rabbit.connection.ConnectionFactory rabbitConnectionFactory;

    @MockitoBean
    private ReserveService reserveService;

    @BeforeEach
    void authenticate() throws Exception {
        byte[] key = MessageDigest.getInstance("SHA-256")
                .digest("synthetic-advice-test-only".getBytes(StandardCharsets.UTF_8));
        String token = Jwts.builder().subject("advice-test-user").claim("authorities", "ROLE_USER")
                .signWith(Keys.hmacShaKeyFor(key)).compact();
        client = client.mutate().defaultHeader("Authorization", "Bearer " + token).build();
    }

    @Test
    void missingReservationUsesDeclaredBusinessError() {
        when(reserveService.create(any()))
                .thenReturn(Mono.error(new EntityNotFoundException("missing-synthetic")));

        client.post().uri("/api/v1/requests/evaluates").contentType(MediaType.APPLICATION_JSON)
                .bodyValue(VALID_CLIENT_INPUT).exchange()
                .expectStatus().isBadRequest().expectHeader().contentTypeCompatibleWith(MediaType.APPLICATION_JSON)
                .expectBody().jsonPath("$.status").isEqualTo(400).jsonPath("$.code").isEqualTo("E003")
                .jsonPath("$.timestamp").exists().jsonPath("$.errors").isEmpty();
    }

    @Test
    void unexpectedFailureUsesCommonServerError() {
        when(reserveService.create(any()))
                .thenReturn(Mono.error(new IllegalStateException("synthetic failure")));

        client.post().uri("/api/v1/requests/evaluates").contentType(MediaType.APPLICATION_JSON)
                .bodyValue(VALID_CLIENT_INPUT).exchange()
                .expectStatus().is5xxServerError().expectHeader().contentTypeCompatibleWith(MediaType.APPLICATION_JSON)
                .expectBody().jsonPath("$.status").isEqualTo(500).jsonPath("$.code").isEqualTo("E999")
                .jsonPath("$.errors").isEmpty();
    }

    @Test
    void forgedTokenIsRejectedWithoutCallingService() throws Exception {
        byte[] otherKey = MessageDigest.getInstance("SHA-256")
                .digest("another-secret".getBytes(StandardCharsets.UTF_8));
        String forged = Jwts.builder().subject("advice-test-user").claim("authorities", "ROLE_ADMIN")
                .signWith(Keys.hmacShaKeyFor(otherKey)).compact();

        // 기본 헤더의 유효 토큰을 지우고 위조 토큰만 보낸다.
        WebTestClient forgedClient = client.mutate().defaultHeaders(h -> h.remove("Authorization")).build();
        forgedClient.post().uri("/api/v1/requests/evaluates").header("Authorization", "Bearer " + forged)
                .contentType(MediaType.APPLICATION_JSON).bodyValue(VALID_CLIENT_INPUT).exchange()
                .expectStatus().isUnauthorized();
        verify(reserveService, never()).create(any());
    }

    @Test
    void healthRouteStillReturnsServiceInformation() {
        client.get().uri("/actuator/health-info").exchange().expectStatus().isOk()
                .expectBody(String.class).value(body -> org.assertj.core.api.Assertions.assertThat(body)
                        .contains("Reserve Request Service"));
    }
}
