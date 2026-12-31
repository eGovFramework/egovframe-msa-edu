package org.egovframe.cloud.servlet.exception;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import java.util.Map;
import org.junit.jupiter.api.Test;
import org.springframework.context.support.StaticMessageSource;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.RequestBuilder;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

class ExceptionHandlerAdviceTest {

    private final MockMvc mvc = MockMvcBuilders.standaloneSetup(new TestController())
            .setControllerAdvice(new ExceptionHandlerAdvice(new StaticMessageSource())).build();

    @Test
    void 읽을_수_없는_JSON_본문은_400으로_응답한다() throws Exception {
        expectInvalidInput(post("/body").contentType(MediaType.APPLICATION_JSON).content("{\"name\":"));
        expectInvalidInput(post("/body").contentType(MediaType.APPLICATION_JSON).content("[1]"));
        expectInvalidInput(post("/body").contentType(MediaType.APPLICATION_JSON));
    }

    @Test
    void 지원하지_않는_본문_형식은_400으로_응답한다() throws Exception {
        expectInvalidInput(post("/body").contentType(MediaType.TEXT_PLAIN).content("text"));
    }

    @Test
    void 필수_파라미터와_파일이_없으면_400으로_응답한다() throws Exception {
        expectInvalidInput(post("/parameter"));
        expectInvalidInput(multipart("/file"));
        expectInvalidInput(post("/file").contentType(MediaType.APPLICATION_JSON).content("{}"));
    }

    @Test
    void 처리_중_발생한_예외는_500을_유지한다() throws Exception {
        mvc.perform(post("/body").contentType(MediaType.APPLICATION_JSON).content("{}"))
                .andExpect(status().isInternalServerError())
                .andExpect(jsonPath("$.code").value("E999"));
    }

    private void expectInvalidInput(RequestBuilder request) throws Exception {
        mvc.perform(request).andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.code").value("E001"))
                .andExpect(jsonPath("$.errors").isEmpty());
    }

    @RestController
    static class TestController {

        @PostMapping("/body")
        void body(@RequestBody Map<String, String> body) {
            throw new IllegalStateException("업무 처리 실패");
        }

        @PostMapping("/parameter")
        void parameter(@RequestParam("name") String name) {
        }

        @PostMapping("/file")
        void file(@RequestPart("file") MultipartFile file) {
        }
    }
}
