package org.egovframe.cloud.reserverequestservice;

import static org.assertj.core.api.Assertions.assertThat;

import org.egovframe.cloud.reserverequestservice.domain.ReserveRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@ActiveProfiles(profiles = "test")
class ReserveRequestServiceApplicationTests {

    @Test
    void contextLoads(@Autowired ReserveRepository repository) {
        assertThat(repository.count().block()).isZero();
    }

}
