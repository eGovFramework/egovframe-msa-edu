package org.egovframe.cloud.reserverequestservice.api;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.LocalDateTime;

import org.egovframe.cloud.common.domain.Role;
import org.egovframe.cloud.reserverequestservice.ReserveRequestServiceApplication;
import org.egovframe.cloud.reserverequestservice.api.dto.ReserveResponseDto;
import org.egovframe.cloud.reserverequestservice.api.dto.ReserveSaveRequestDto;
import org.egovframe.cloud.reserverequestservice.config.WithCustomMockUser;
import org.egovframe.cloud.reserverequestservice.domain.Reserve;
import org.egovframe.cloud.reserverequestservice.domain.ReserveRepository;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.NullSource;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.reactive.server.WebTestClient;

@SpringBootTest(classes = ReserveRequestServiceApplication.class, webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@ActiveProfiles("test")
class ReserveApiControllerTest {

	@Autowired
	private ReserveRepository reserveRepository;

	@Autowired
	private WebTestClient webTestClient;

	@AfterEach
	void tearDown() {
		reserveRepository.deleteAll().block();
	}

	@ParameterizedTest
	@NullSource
	@ValueSource(strings = "other-user")
	@WithCustomMockUser(userId = "user", role = Role.USER)
	void 사용자_예약_성공(String requestedUserId) {
		ReserveSaveRequestDto request = ReserveSaveRequestDto.builder()
			.reserveItemId(101L)
			.userId(requestedUserId)
			.userContactNo("010-0000-0000")
			.userEmail("user@example.com")
			.reserveQty(50)
			.reservePurposeContent("test")
			.reserveStartDate(LocalDateTime.of(2021, 9, 9, 1, 1))
			.reserveEndDate(LocalDateTime.of(2021, 9, 20, 1, 1))
			.build();

		ReserveResponseDto response = webTestClient.post()
			.uri("/api/v1/requests/evaluates")
			.bodyValue(request)
			.exchange()
			.expectStatus().isCreated()
			.expectBody(ReserveResponseDto.class)
			.returnResult().getResponseBody();

		assertThat(response).isNotNull();
		assertThat(response.getUserId()).isEqualTo("user");
		assertThat(response.getReserveQty()).isEqualTo(request.getReserveQty());
		assertThat(response.getReservePurposeContent()).isEqualTo(request.getReservePurposeContent());

		Reserve saved = reserveRepository.findById(response.getReserveId()).block();
		assertThat(saved).isNotNull();
		assertThat(saved.getUserId()).isEqualTo("user");
		assertThat(saved.getReserveQty()).isEqualTo(request.getReserveQty());
		assertThat(saved.getReservePurposeContent()).isEqualTo(request.getReservePurposeContent());
	}
}