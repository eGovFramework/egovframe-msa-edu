package org.egovframe.cloud.userservice.service.user;

import org.egovframe.cloud.userservice.api.user.dto.SocialUserResponseDto;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

/** 네이버와 카카오의 사용자 정보 응답을 공통 DTO로 변환합니다. */
@Component
public class SocialUserClient {

    private final RestClient restClient;
    private final String naverUserInfoUri;
    private final String kakaoUserInfoUri;

    public SocialUserClient(RestClient restClient,
            @Value("${spring.security.oauth2.client.provider.naver.user-info-uri}") String naverUserInfoUri,
            @Value("${spring.security.oauth2.client.provider.kakao.user-info-uri}") String kakaoUserInfoUri) {
        this.restClient = restClient;
        this.naverUserInfoUri = naverUserInfoUri;
        this.kakaoUserInfoUri = kakaoUserInfoUri;
    }

    public SocialUserResponseDto getNaverUserInfo(String token) {
        JsonObject body = getUserInfo(naverUserInfoUri, token);
        if (body == null || !"00".equals(text(body, "resultcode")) || !body.has("response")) {
            return null;
        }
        JsonObject response = body.getAsJsonObject("response");
        return SocialUserResponseDto.builder()
                .id(text(response, "id"))
                .email(text(response, "email"))
                .name(text(response, "name"))
                .build();
    }

    public SocialUserResponseDto getKakaoUserInfo(String token) {
        JsonObject body = getUserInfo(kakaoUserInfoUri, token);
        String id = body == null ? null : text(body, "id");
        if (id == null) {
            return null;
        }
        JsonObject account = body.getAsJsonObject("kakao_account");
        JsonObject profile = account.getAsJsonObject("profile");
        return SocialUserResponseDto.builder()
                .id(id)
                .email(text(account, "email"))
                .name(profile == null ? null : text(profile, "nickname"))
                .build();
    }

    private JsonObject getUserInfo(String uri, String token) {
        String body = restClient.get().uri(uri)
                .header(HttpHeaders.ACCEPT, "text/plain, application/json, application/*+json, */*")
                .headers(headers -> {
                    headers.setBearerAuth(token);
                    headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);
                })
                .retrieve().body(String.class);
        return body == null || body.isEmpty() ? null : JsonParser.parseString(body).getAsJsonObject();
    }

    private static String text(JsonObject object, String key) {
        JsonElement value = object.get(key);
        return value == null || value.getAsString().isEmpty() ? null : value.getAsString();
    }
}
