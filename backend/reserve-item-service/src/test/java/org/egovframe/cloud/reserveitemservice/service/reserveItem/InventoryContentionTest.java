package org.egovframe.cloud.reserveitemservice.service.reserveItem;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.Duration;
import java.util.concurrent.TimeUnit;

import org.egovframe.cloud.reserveitemservice.config.R2dbcConfig;
import org.egovframe.cloud.reserveitemservice.domain.reserveItem.ReserveItem;
import org.egovframe.cloud.reserveitemservice.domain.reserveItem.ReserveItemRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.cloud.stream.function.StreamBridge;
import org.springframework.context.annotation.Import;
import org.springframework.r2dbc.core.DatabaseClient;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.transaction.ReactiveTransactionManager;
import org.springframework.transaction.reactive.TransactionalOperator;

import reactor.core.publisher.Mono;
import reactor.core.publisher.Sinks;
import reactor.core.scheduler.Schedulers;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
@Import(R2dbcConfig.class)
class InventoryContentionTest {

    @Autowired ReserveItemService service;
    @Autowired ReserveItemRepository items;
    @Autowired DatabaseClient database;
    @Autowired ReactiveTransactionManager transactions;
    @MockitoBean StreamBridge streamBridge;

    @Test
    void onlyOneTransactionCanTakeTheLastItem() throws Exception {
        ReserveItem item = items.save(ReserveItem.builder().reserveItemName("last")
                .totalQty(1).inventoryQty(1).build()).block();
        Long id = item.getReserveItemId();
        Sinks.One<Void> release = Sinks.one();
        Sinks.One<Boolean> deducted = Sinks.one();
        var first = TransactionalOperator.create(transactions).transactional(
                service.updateInventory(id, 1).flatMap(result -> {
                    deducted.tryEmitValue(result);
                    return release.asMono().thenReturn(result);
                })).subscribeOn(Schedulers.boundedElastic()).toFuture();
        try {
            assertThat(deducted.asMono().block(Duration.ofSeconds(5))).isTrue();
            var second = service.updateInventory(id, 1).subscribeOn(Schedulers.boundedElastic()).toFuture();
            // 두 번째 트랜잭션이 실제로 같은 행에서 대기할 때까지 첫 번째 커밋을 보류합니다.
            database.sql("SELECT COUNT(*) FROM INFORMATION_SCHEMA.SESSIONS WHERE BLOCKER_ID IS NOT NULL")
                    .map((row, metadata) -> row.get(0, Long.class)).one()
                    .filter(count -> count > 0)
                    .repeatWhenEmpty(repeat -> repeat.delayElements(Duration.ofMillis(10)))
                    .block(Duration.ofSeconds(3));
            release.tryEmitEmpty();
            assertThat(first.get(5, TimeUnit.SECONDS)).isTrue();
            assertThat(second.get(5, TimeUnit.SECONDS)).isFalse();
            assertThat(items.findById(id).block().getInventoryQty()).isZero();
        } finally {
            release.tryEmitEmpty();
            items.deleteById(id).block();
        }
    }
}
