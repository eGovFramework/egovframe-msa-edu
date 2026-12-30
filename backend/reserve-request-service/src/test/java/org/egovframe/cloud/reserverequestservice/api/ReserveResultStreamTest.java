package org.egovframe.cloud.reserverequestservice.api;

import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import java.nio.charset.StandardCharsets;
import java.time.Duration;

import org.egovframe.cloud.reserverequestservice.config.MessageListenerContainerFactory;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.ArgumentCaptor;
import org.springframework.amqp.core.AmqpAdmin;
import org.springframework.amqp.core.Message;
import org.springframework.amqp.core.MessageListener;
import org.springframework.amqp.rabbit.listener.MessageListenerContainer;

import reactor.test.StepVerifier;

class ReserveResultStreamTest {

    private final MessageListenerContainerFactory factory = mock(MessageListenerContainerFactory.class);
    private final MessageListenerContainer container = mock(MessageListenerContainer.class);
    private final AmqpAdmin admin = mock(AmqpAdmin.class);
    private final ReserveApiController controller = new ReserveApiController(null, factory, admin, null);

    private void deliver(String result) {
        ArgumentCaptor<MessageListener> listener = ArgumentCaptor.forClass(MessageListener.class);
        verify(container).setupMessageListener(listener.capture());
        listener.getValue().onMessage(new Message(result.getBytes(StandardCharsets.UTF_8)));
    }

    @ParameterizedTest
    @ValueSource(strings = {"true", "false"})
    void resultAfterHeartbeatEndsStream(String result) {
        when(factory.createMessageListenerContainer("late")).thenReturn(container);
        StepVerifier.withVirtualTime(() -> controller.receiveReservationResult("late"))
                .expectSubscription()
                .thenAwait(Duration.ofSeconds(6))
                .then(() -> deliver(result))
                .thenAwait(Duration.ofSeconds(15))
                .expectNext("no news is good news", result)
                .expectComplete()
                .verify(Duration.ofSeconds(3));
        verify(container).stop();
        verify(admin).deleteQueue("late");
    }

    @Test
    void cancellationBeforeResultReleasesQueue() {
        when(factory.createMessageListenerContainer("pending")).thenReturn(container);
        StepVerifier.withVirtualTime(() -> controller.receiveReservationResult("pending"))
                .expectSubscription()
                .thenAwait(Duration.ofSeconds(5))
                .expectNext("no news is good news")
                .thenCancel()
                .verify(Duration.ofSeconds(3));
        verify(container).stop();
        verify(admin).deleteQueue("pending");
    }
}
