package org.egovframe.cloud.reserverequestservice.api;

import java.nio.charset.StandardCharsets;
import java.time.Duration;

import org.egovframe.cloud.reserverequestservice.api.dto.ReserveResponseDto;
import org.egovframe.cloud.reserverequestservice.api.dto.ReserveSaveRequestDto;
import org.egovframe.cloud.reserverequestservice.config.MessageListenerContainerFactory;
import org.egovframe.cloud.reserverequestservice.domain.Category;
import org.egovframe.cloud.reserverequestservice.service.ReserveService;
import org.springframework.amqp.core.AmqpAdmin;
import org.springframework.amqp.core.MessageListener;
import org.springframework.amqp.rabbit.listener.MessageListenerContainer;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import reactor.core.scheduler.Schedulers;

/**
 * org.egovframe.cloud.reserverequestservice.api.ReserveApiController
 *
 * 예약 신청 rest controller class
 *
 * @author 표준프레임워크센터 shinmj
 * @version 1.0
 * @since 2021/09/16
 *
 * <pre>
 * << 개정이력(Modification Information) >>
 *
 *     수정일        수정자           수정내용
 *  ----------    --------    ---------------------------
 *  2021/09/16    shinmj       최초 생성
 * </pre>
 */
@Tag(name = "Reserve Request API", description = "예약 신청 관리 API")
@RequiredArgsConstructor
@RestController
public class ReserveApiController {

    private static final String KEEPALIVE = "no news is good news";

    private final ReserveService reserveService;
    private final MessageListenerContainerFactory messageListenerContainerFactory;
    private final AmqpAdmin amqpAdmin;

    private final Environment env;

    /**
     * 서비스 상태 확인
     *
     * @return
     */
    @GetMapping("/actuator/health-info")
    public String status() {
        return String.format("GET Reserve Request Service on" +
                "\n local.server.port :" + env.getProperty("local.server.port")
                + "\n egov.message :" + env.getProperty("egov.message")
        );
    }

    /**
     * 예약 신청 - 심사
     *
     * @param saveRequestDtoMono
     * @return
     */
    @PostMapping("/api/v1/requests/evaluates")
    @ResponseStatus(HttpStatus.CREATED)
    public Mono<ReserveResponseDto> create(@Validated(ReserveSaveRequestDto.ClientInput.class) @RequestBody Mono<ReserveSaveRequestDto> saveRequestDtoMono) {
        return saveRequestDtoMono.flatMap(reserveService::create);
    }

    /**
     * 예약 신청 - 실시간
     *
     * @param saveRequestDtoMono
     * @return
     */
    @PostMapping("/api/v1/requests")
    @ResponseStatus(HttpStatus.CREATED)
    public Mono<ReserveResponseDto> save(@Validated(ReserveSaveRequestDto.ClientInput.class) @RequestBody Mono<ReserveSaveRequestDto> saveRequestDtoMono) {
        return saveRequestDtoMono
            .flatMap(saveRequestDto -> {
            if (Category.EDUCATION.isEquals(saveRequestDto.getCategoryId())) {
                return reserveService.saveForEvent(saveRequestDto);
            }
            return reserveService.save(saveRequestDto);
        });
    }

    /**
     * 실시간 예약 신청 후 결과 여부 subscribe
     *
     * @param reserveId
     * @return
     */
    @CrossOrigin()
    @GetMapping(value = "/api/v1/requests/direct/{reserveId}", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public Flux<String> receiveReservationResult(@PathVariable("reserveId") String reserveId) {
        Flux<String> result = Flux.<String>create(sink -> {
            MessageListenerContainer container = messageListenerContainerFactory.createMessageListenerContainer(reserveId);
            container.setupMessageListener((MessageListener) message ->
                    sink.next(new String(message.getBody(), StandardCharsets.UTF_8)));
            sink.onDispose(() -> {
                container.stop();
                amqpAdmin.deleteQueue(reserveId);
            });
            container.start();
        })
        // 리스너 시작·종료가 HTTP 또는 RabbitMQ 처리 스레드를 막지 않도록 분리합니다.
        .subscribeOn(Schedulers.boundedElastic())
        .cancelOn(Schedulers.boundedElastic());

        return Flux.interval(Duration.ofSeconds(5))
                .map(tick -> KEEPALIVE)
                .mergeWith(result)
                .takeUntil(payload -> !KEEPALIVE.equals(payload));
    }

}
