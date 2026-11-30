package org.egovframe.cloud.apigateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.security.authorization.ReactiveAuthorizationManager;
import org.springframework.security.config.Customizer;
import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.web.server.SecurityWebFilterChain;
import org.springframework.security.web.server.authentication.HttpStatusServerEntryPoint;
import org.springframework.security.web.server.authorization.AuthorizationContext;
import org.springframework.security.web.server.firewall.ServerWebExchangeFirewall;
import org.springframework.security.web.server.header.ReferrerPolicyServerHttpHeadersWriter.ReferrerPolicy;
import org.springframework.security.web.server.header.XFrameOptionsServerHttpHeadersWriter.Mode;

/**
 * org.egovframe.cloud.apigateway.config.WebFluxSecurityConfig
 * <p>
 * Spring Security Config 클래스
 * ReactiveAuthorizationManager<AuthorizationContext> 구현체 ReactiveAuthorization 클래스를 통해 인증/인가 처리를 구현한다.
 *
 * @author 표준프레임워크센터 jaeyeolkim
 * @version 1.0
 * @since 2021/06/30
 *
 * <pre>
 * << 개정이력(Modification Information) >>
 *
 *     수정일        수정자           수정내용
 *  ----------    --------    ---------------------------
 *  2021/06/30    jaeyeolkim  최초 생성
 * </pre>
 */
@Configuration
@EnableWebFluxSecurity
public class WebFluxSecurityConfig {

    private final static String[] PERMITALL_ANTPATTERNS = {
            ReactiveAuthorization.AUTHORIZATION_URI, "/", "/csrf",
            "/user-service/login", "/user-service/auth/login", "/?*-service/api/v1/messages/**", "/api/v1/messages/**",
            "/?*-service/actuator/?*", "/actuator/?*",
            "/v3/api-docs/**", "/?*-service/v3/api-docs", "/?*-service/v3/api-docs/**",
            "/swagger*/**", "/webjars/**",
            "/?*-service/swagger-ui.html", "/?*-service/swagger-ui/**", "/?*-service/webjars/**"
    };
    private final static String USER_JOIN_ANTPATTERNS = "/user-service/api/v1/users";

    /**
     * WebFlux 스프링 시큐리티 설정
     *
     * @see ReactiveAuthorization
     * @param http
     * @param check check(Mono<Authentication> authentication, AuthorizationContext context)
     * @return
     * @throws Exception
     */
    @Bean
    SecurityWebFilterChain configure(ServerHttpSecurity http, ReactiveAuthorizationManager<AuthorizationContext> check) throws Exception {
        http.headers(headers -> headers
                .frameOptions(frameOptions -> frameOptions.mode(Mode.DENY))
                .contentTypeOptions(Customizer.withDefaults())
                .referrerPolicy(referrer -> referrer.policy(ReferrerPolicy.SAME_ORIGIN))
                .contentSecurityPolicy(cps -> cps.policyDirectives("default-src 'self'; frame-ancestors 'none'; base-uri 'self'")));

    	http.csrf(csrf -> csrf.disable())
            .formLogin(formLogin -> formLogin.disable())
            .httpBasic(httpBasic -> httpBasic.authenticationEntryPoint(new HttpStatusServerEntryPoint(HttpStatus.UNAUTHORIZED))) // login dialog disabled & 401 HttpStatus return
            .authorizeExchange(exchanges -> exchanges
                .pathMatchers(PERMITALL_ANTPATTERNS).permitAll()
                .pathMatchers(HttpMethod.POST, USER_JOIN_ANTPATTERNS).permitAll()
                .anyExchange().access(check));

        return http.build();
    }

    /**
     * Spring Security 방화벽 : 기본 검증은 유지하고 Gateway 필터의 요청 헤더 변경(RemoveRequestHeader 등)을 허용한다.
     * WebFluxSecurityConfiguration 이 단일 ServerWebExchangeFirewall 빈을 WebFilterChainProxy 에 적용한다.
     *
     * @see GatewayServerWebExchangeFirewall
     */
    @Bean
    ServerWebExchangeFirewall serverWebExchangeFirewall() {
        return new GatewayServerWebExchangeFirewall();
    }

}
