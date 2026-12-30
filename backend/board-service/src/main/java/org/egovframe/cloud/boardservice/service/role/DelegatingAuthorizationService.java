package org.egovframe.cloud.boardservice.service.role;

import org.springframework.cloud.client.loadbalancer.LoadBalanced;
import org.springframework.http.HttpHeaders;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.client.RestClient;
import org.springframework.web.util.UriComponentsBuilder;

import jakarta.servlet.http.HttpServletRequest;

/**
 * SecurityConfig의 SpEL에서 호출하는 이름으로 user-service 인가 API를 연결합니다.
 */
@Service("authorizationService")
public class DelegatingAuthorizationService {

    private static final String SERVICE_PATH_PREFIX = "/board-service";

    private final RestClient restClient;

    public DelegatingAuthorizationService(@LoadBalanced RestClient.Builder builder) {
        this.restClient = builder.build();
    }

    public Boolean isAuthorization(HttpServletRequest request, Authentication authentication) {
        String path = SERVICE_PATH_PREFIX + request.getRequestURI();
        String method = request.getMethod();
        String url = UriComponentsBuilder.fromUriString("http://user-service/api/v1/authorizations/check")
                .queryParam("httpMethod", method)
                .queryParam("requestPath", path)
                .build(true)
                .toUriString();
        RestClient.RequestHeadersSpec<?> check = restClient.get().uri(url)
                .header(HttpHeaders.ACCEPT, "application/json, application/*+json");
        String authHeader = request.getHeader(HttpHeaders.AUTHORIZATION);
        if (StringUtils.hasText(authHeader)) {
            check.header(HttpHeaders.AUTHORIZATION, authHeader);
        }
        return Boolean.TRUE.equals(check.retrieve().body(Boolean.class));
    }

}
