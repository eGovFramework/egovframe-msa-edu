package org.egovframe.cloud.apigateway.config;

import org.springframework.http.server.reactive.ServerHttpRequest;
import org.springframework.http.server.reactive.ServerHttpRequestDecorator;
import org.springframework.security.web.server.firewall.ServerWebExchangeFirewall;
import org.springframework.security.web.server.firewall.StrictServerWebExchangeFirewall;
import org.springframework.web.server.ServerWebExchange;
import org.springframework.web.server.ServerWebExchangeDecorator;

import reactor.core.publisher.Mono;

/**
 * org.egovframe.cloud.apigateway.config.GatewayServerWebExchangeFirewall
 * <p>
 * Spring Security 기본 방화벽(StrictServerWebExchangeFirewall)의 검증은 그대로 적용하면서,
 * Spring Cloud Gateway 필터가 요청 헤더를 변경(request.mutate())할 수 있도록 보정한 방화벽.
 * <p>
 * Spring Security 5.8 의 StrictServerWebExchangeFirewall 은 요청 헤더를 HttpHeaders 하위 클래스(StrictFirewallHttpHeaders)로 감싸는데,
 * 내부 헤더가 읽기 전용(ReadOnlyHttpHeaders)이고 request.mutate() 에서 쓰기 가능한 헤더로 풀리지 않는다.
 * 그 결과 RemoveRequestHeader 등 헤더를 변경하는 Gateway 필터가 UnsupportedOperationException 으로 500 오류를 반환한다.
 * (user-service 라우트의 RemoveRequestHeader=Cookie → 로그인 /user-service/login 500 오류)
 * Spring Security 6.3.5 이상에서 수정된 방식과 같이 mutate() 는 방화벽 래퍼가 아닌 원본 요청을 기준으로 수행한다.
 *
 * <pre>
 * << 개정이력(Modification Information) >>
 *
 *     수정일        수정자           수정내용
 *  ----------    --------    ---------------------------
 *  2026/11/10                Gateway 헤더 변경 필터 500 오류 수정
 * </pre>
 */
public class GatewayServerWebExchangeFirewall implements ServerWebExchangeFirewall {

    private final StrictServerWebExchangeFirewall strictFirewall = new StrictServerWebExchangeFirewall();

    @Override
    public Mono<ServerWebExchange> getFirewalledExchange(ServerWebExchange exchange) {
        return this.strictFirewall.getFirewalledExchange(exchange).map(MutableRequestExchange::new);
    }

    private static final class MutableRequestExchange extends ServerWebExchangeDecorator {

        private MutableRequestExchange(ServerWebExchange delegate) {
            super(delegate);
        }

        @Override
        public ServerHttpRequest getRequest() {
            return new MutableRequest(super.getRequest());
        }
    }

    private static final class MutableRequest extends ServerHttpRequestDecorator {

        private MutableRequest(ServerHttpRequest firewalledRequest) {
            super(firewalledRequest);
        }

        /**
         * 방화벽 요청(StrictFirewallHttpRequest)의 원본 요청으로 Builder 를 생성해 헤더를 쓰기 가능한 상태로 변경할 수 있게 한다.
         */
        @Override
        public Builder mutate() {
            ServerHttpRequest firewalledRequest = getDelegate();
            if (firewalledRequest instanceof ServerHttpRequestDecorator) {
                return ((ServerHttpRequestDecorator) firewalledRequest).getDelegate().mutate();
            }
            return firewalledRequest.mutate();
        }
    }
}
