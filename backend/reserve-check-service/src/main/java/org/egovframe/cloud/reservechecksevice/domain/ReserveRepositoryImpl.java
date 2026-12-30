package org.egovframe.cloud.reservechecksevice.domain;

import static org.springframework.data.relational.core.query.Criteria.where;

import java.io.IOException;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;
import java.util.concurrent.TimeoutException;
import java.util.function.Supplier;

import org.egovframe.cloud.common.exception.BusinessException;
import org.egovframe.cloud.common.exception.dto.ErrorCode;
import org.egovframe.cloud.reservechecksevice.api.dto.ReserveRequestDto;
import org.egovframe.cloud.reservechecksevice.client.ReserveItemServiceClient;
import org.egovframe.cloud.reservechecksevice.client.UserServiceClient;
import org.egovframe.cloud.reservechecksevice.client.dto.ReserveItemRelationResponseDto;
import org.egovframe.cloud.reservechecksevice.client.dto.UserResponseDto;
import org.springframework.cloud.client.circuitbreaker.NoFallbackAvailableException;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.r2dbc.core.R2dbcEntityTemplate;
import org.springframework.data.relational.core.query.Criteria;
import org.springframework.data.relational.core.query.Query;
import org.springframework.data.relational.core.query.Update;
import org.springframework.util.StringUtils;
import org.springframework.web.reactive.function.client.WebClientRequestException;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import feign.FeignException;
import io.github.resilience4j.circuitbreaker.CallNotPermittedException;
import io.github.resilience4j.circuitbreaker.CircuitBreakerRegistry;
import io.github.resilience4j.reactor.circuitbreaker.operator.CircuitBreakerOperator;
import lombok.RequiredArgsConstructor;
import reactor.core.publisher.Flux;
import reactor.core.publisher.Mono;
import reactivefeign.client.ReactiveFeignException;
import reactivefeign.client.ReadTimeoutException;
import reactor.util.retry.Retry;

/**
 * org.egovframe.cloud.reservechecksevice.domain.ReserveRepositoryImpl
 *
 * 예약 도메인 custom repository 구현 클래스
 *
 * @author 표준프레임워크센터 shinmj
 * @version 1.0
 * @since 2021/09/15
 *
 * <pre>
 * << 개정이력(Modification Information) >>
 *
 *     수정일        수정자           수정내용
 *  ----------    --------    ---------------------------
 *  2021/09/15    shinmj       최초 생성
 * </pre>
 */
@RequiredArgsConstructor
public class ReserveRepositoryImpl implements ReserveRepositoryCustom{
    private static final String RESERVE_ITEM_CIRCUIT_BREAKER_NAME = "reserve-item";
    private static final String USER_CIRCUIT_BREAKER_NAME = "user";
    private static final Retry READ_RETRY = Retry.backoff(2, Duration.ofMillis(200))
            .filter(ReserveRepositoryImpl::isTransientReadFailure)
            .onRetryExhaustedThrow((spec, signal) -> signal.failure());

    private final R2dbcEntityTemplate entityTemplate;
    private final ReserveItemServiceClient reserveItemServiceClient;
    private final UserServiceClient userServiceClient;
    private final CircuitBreakerRegistry circuitBreakerRegistry;

    /**
     * 조회조건 목록 조회
     *
     * @param requestDto
     * @param pageable
     * @return
     */
    @Override
    public Flux<Reserve> search(ReserveRequestDto requestDto, Pageable pageable) {

        return entityTemplate.select(Reserve.class)
                .matching(Query.query(Criteria.from(whereQuery(requestDto)))
                        .sort(Sort.by(Sort.Direction.DESC, "create_date"))
                        .with(pageable))
                .all()
                .flatMap(this::loadRelations)
                .switchIfEmpty(Flux.empty());
    }

    /**
     * 조회조건 목록 조회시 총 count 조회
     *
     * @param requestDto
     * @param pageable
     * @return
     */
    @Override
    public Mono<Long> searchCount(ReserveRequestDto requestDto, Pageable pageable) {
        return entityTemplate.select(Reserve.class)
                .matching(Query.query(Criteria.from(whereQuery(requestDto)))
                        .sort(Sort.by(Sort.Direction.DESC, "create_date"))
                        .with(pageable))
                .count();
    }

    /**
     * 예약정보 한건 조회시 relation 같이 조회
     *
     * @param reserveId
     * @return
     */
    @Override
    public Mono<Reserve> findReserveById(String reserveId) {
        return entityTemplate.selectOne(Query.query(where("reserve_id").is(reserveId)), Reserve.class)
                .flatMap(this::loadRelations)
                .switchIfEmpty(Mono.empty());

    }

    /**
     * 사용자 예약 목록 조회
     *
     * @param requestDto
     * @param pageable
     * @param userId
     * @return
     */
    @Override
    public Flux<Reserve> searchForUser(ReserveRequestDto requestDto, Pageable pageable, String userId) {
        Criteria where = Criteria.from(whereQuery(requestDto));
        return entityTemplate.select(Reserve.class)
                .matching(Query.query(where.and(where("user_id").is(userId)))
                        .sort(Sort.by(Sort.Direction.DESC, "create_date"))
                        .with(pageable))
                .all()
                .flatMap(this::loadRelations)
                .switchIfEmpty(Flux.empty());
    }

    /**
     * 사용자 예약 목록 건수 조회
     *
     * @param requestDto
     * @param pageable
     * @param userId
     * @return
     */
    @Override
    public Mono<Long> searchCountForUser(ReserveRequestDto requestDto, Pageable pageable, String userId) {
        Criteria where = Criteria.from(whereQuery(requestDto));
        return entityTemplate.select(Reserve.class)
                .matching(Query.query(where.and(where("user_id").is(userId)))
                        .sort(Sort.by(Sort.Direction.DESC, "create_date"))
                        .with(pageable))
                .count();
    }

    /**
     * relation 조회
     *
     * @param reserve
     * @return
     */
    @Override
    public Mono<Reserve> loadRelations(final Reserve reserve) {
        Mono<UserResponseDto> user = requiredRead(USER_CIRCUIT_BREAKER_NAME,
                () -> userServiceClient.findByUserId(reserve.getUserId()));
        Mono<ReserveItemRelationResponseDto> item = requiredRead(RESERVE_ITEM_CIRCUIT_BREAKER_NAME,
                () -> reserveItemServiceClient.findByIdWithRelations(reserve.getReserveItemId()));
        return Mono.zip(user, item, (owner, product) -> reserve.setUser(owner).setReserveItem(product.toEntity()));
    }

    /**
     * 조회 기간에 예약된 건 조회
     *
     * @param reserveItemId
     * @param startDate
     * @param endDate
     * @return
     */
    @Override
    public Flux<Reserve> findAllByReserveDate(Long reserveItemId, LocalDateTime startDate, LocalDateTime endDate) {
        return entityTemplate.select(Reserve.class)
                .matching(Query.query(where("reserve_item_id").is(reserveItemId)
                        .and ("reserve_start_date").lessThanOrEquals(endDate)
                        .and("reserve_end_date").greaterThanOrEquals(startDate)
                        .and("reserve_status_id").not(ReserveStatus.CANCEL.getKey())
                ))
                .all();
    }

    /**
     * 조회 기간에 예약된 건 조회
     * 현 예약건은 제외
     *
     * @param reserveItemId
     * @param startDate
     * @param endDate
     * @return
     */
    @Override
    public Flux<Reserve> findAllByReserveDateWithoutSelf(String reserveId, Long reserveItemId, LocalDateTime startDate, LocalDateTime endDate) {
        return entityTemplate.select(Reserve.class)
            .matching(Query.query(where("reserve_item_id").is(reserveItemId)
                .and ("reserve_start_date").lessThanOrEquals(endDate)
                .and("reserve_end_date").greaterThanOrEquals(startDate)
                .and("reserve_id").not(reserveId)
                .and("reserve_status_id").not(ReserveStatus.CANCEL.getKey())
            ))
            .all();
    }

    /**
     * 조회 기간에 예약된 건수 조회
     * 현 예약건은 제외
     *
     * @param reserveItemId
     * @param startDate
     * @param endDate
     * @return
     */
    @Override
    public Mono<Long> findAllByReserveDateWithoutSelfCount(String reserveId, Long reserveItemId, LocalDateTime startDate, LocalDateTime endDate) {
        return entityTemplate.select(Reserve.class)
            .matching(Query.query(where("reserve_item_id").is(reserveItemId)
                .and ("reserve_start_date").lessThanOrEquals(endDate)
                .and("reserve_end_date").greaterThanOrEquals(startDate)
                .and("reserve_id").not(reserveId)
                .and("reserve_status_id").not(ReserveStatus.CANCEL.getKey())
            ))
            .count();
    }

    /**
     * 예약 insert
     * pk(reserveId)를 서비스에서 생성하여 insert 하기 위함.
     *
     * @param reserve
     * @return
     */
    @Override
    public Mono<Reserve> insert(Reserve reserve) {
        return entityTemplate.insert(reserve);
    }

    /**
     * 현재 상태가 허용 목록에 있을 때만 예약 상태를 변경한다.
     * WHERE 조건(허용 상태 목록)과 SET 을 한 번의 UPDATE 문으로 실행해, 조건 확인과 반영이
     * DB 엔진 안에서 원자적으로 처리되도록 한다. findById 로 읽은 뒤 메모리에서 상태를 확인하고
     * 다시 저장하는 방식은 두 요청이 거의 동시에 findById 를 호출하면(둘 다 아직 갱신 전 상태를 읽음)
     * 둘 다 조건을 통과해버리는 문제가 있어, 그 대신 이 메서드를 쓴다.
     *
     * @param reserveId
     * @param allowedCurrentStatuses
     * @param newStatusId
     * @return
     */
    @Override
    public Mono<Long> updateStatusIfCurrentStatusIn(String reserveId, Collection<String> allowedCurrentStatuses, String newStatusId) {
        return entityTemplate.update(
                Query.query(where("reserve_id").is(reserveId)
                        .and("reserve_status_id").in(allowedCurrentStatuses)),
                Update.update("reserve_status_id", newStatusId),
                Reserve.class);
    }

    // 필수 연관 조회만 재시도합니다. 재시도 전체를 회로 차단기에서 한 번의 요청으로 집계합니다.
    private <T> Mono<T> requiredRead(String name, Supplier<Mono<T>> read) {
        return Mono.defer(read)
                // Spring Cloud가 감싼 시간 초과와 HTTP 응답을 원래 원인으로 구분합니다.
                .onErrorMap(NoFallbackAvailableException.class, Throwable::getCause)
                .timeout(Duration.ofSeconds(2))
                .retryWhen(READ_RETRY)
                .timeout(Duration.ofSeconds(5))
                .switchIfEmpty(Mono.error(() -> new BusinessException(ErrorCode.SERVICE_UNAVAILABLE)))
                .transformDeferred(CircuitBreakerOperator.of(circuitBreakerRegistry.circuitBreaker(name)))
                .onErrorMap(ReserveRepositoryImpl::isRemoteFailure, error -> new BusinessException(switch (status(error)) {
                    case 401 -> ErrorCode.UNAUTHORIZED;
                    case 403 -> ErrorCode.ACCESS_DENIED;
                    default -> ErrorCode.SERVICE_UNAVAILABLE;
                }));
    }

    private static int status(Throwable error) {
        if (error instanceof FeignException response) {
            return response.status();
        }
        if (error instanceof WebClientResponseException response) {
            return response.getStatusCode().value();
        }
        return 0;
    }

    private static boolean isTransientReadFailure(Throwable error) {
        int status = status(error);
        if (status > 0) {
            return status == 502 || status == 503 || status == 504;
        }
        return error instanceof TimeoutException || error instanceof IOException || error instanceof ReadTimeoutException
                || error instanceof WebClientRequestException
                || (error instanceof ReactiveFeignException && isTransientReadFailure(error.getCause()));
    }

    private static boolean isRemoteFailure(Throwable error) {
        return error instanceof FeignException || error instanceof WebClientResponseException
                || error instanceof ReactiveFeignException || error instanceof CallNotPermittedException
                || isTransientReadFailure(error);
    }

    /**
     * 조회조건 쿼리
     *
     * @param requestDto
     * @return
     */
    private List<Criteria> whereQuery(ReserveRequestDto requestDto) {
        List<Criteria>criteriaList = new ArrayList<>();

        if (requestDto.getLocationId() != null) {
            criteriaList.add(where("location_id").is(requestDto.getLocationId()));
        }

        if (requestDto.getCategoryId() != null) {
            criteriaList.add(where("category_id").is(requestDto.getCategoryId()));
        }

        if (StringUtils.hasText(requestDto.getKeyword())) {
            if ("item".equals(requestDto.getKeywordType())) {
                criteriaList.add(where("reserve_item_id").like(likeText(requestDto.getKeyword())));
            }
        }
        return criteriaList;
    }

    /**
     * like 검색
     *
     * @param keyword
     * @return
     */
    private String likeText(String keyword) {
        return "%" + keyword + "%";
    }
}
