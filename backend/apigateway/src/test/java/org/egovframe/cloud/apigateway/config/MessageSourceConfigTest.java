package org.egovframe.cloud.apigateway.config;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.boot.test.context.SpringBootTest.WebEnvironment.RANDOM_PORT;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Locale;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.core.io.ClassPathResource;
import org.springframework.http.HttpStatus;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;

@ActiveProfiles(profiles = "test")
@SpringBootTest(webEnvironment = RANDOM_PORT)
class MessageSourceConfigTest {

    @DynamicPropertySource
    static void messagesDirectory(DynamicPropertyRegistry registry) throws IOException {
        // 실제 파일 번들을 사용하되 Portal 공유 볼륨과 테스트 실행 위치에 의존하지 않는다.
        var directory = new ClassPathResource("test-messages").getFile();
        registry.add("messages.directory", directory::getAbsolutePath);
    }

    @Autowired
    private TestRestTemplate restTemplate;

    @Test
    void 특수문자가_포함된_외부_경로에서_메시지를_읽는다(@TempDir Path temp) throws IOException {
        Path directory = Files.createDirectory(temp.resolve("공유 메시지 #1"));
        Files.writeString(directory.resolve("messages_ko.properties"), "sample=외부 메시지\n");

        var source = new MessageSourceConfig().messageSource(directory.toString(), "default");

        assertThat(source.getMessage("sample", null, Locale.KOREAN)).isEqualTo("외부 메시지");
    }

    @ParameterizedTest
    @CsvSource({
            "common.login, ko, 로그인",
            "common.login, en, Login",
            "missing.code, ko, missing.code"
    })
    void 외부_메시지를_언어별로_조회한다(String code, String lang, String expected) {
        var response = restTemplate.getForEntity("/api/v1/messages/{code}/{lang}", String.class, code, lang);

        assertThat(response.getStatusCode()).isEqualTo(HttpStatus.OK);
        assertThat(response.getBody()).isEqualTo(expected);
    }
}