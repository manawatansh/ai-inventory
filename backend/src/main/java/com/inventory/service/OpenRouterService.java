package com.inventory.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class OpenRouterService {

    private static final String CHAT_COMPLETIONS_URL = "https://openrouter.ai/api/v1/chat/completions";

    private final RestClient.Builder restClientBuilder;
    private final ObjectMapper objectMapper;

    @Value("${openrouter.api.key}")
    private String apiKey;

    @Value("${openrouter.api.model}")
    private String model;

    public String generateReply(String systemContent, String userContent) {
        if (apiKey == null || apiKey.isBlank() || apiKey.startsWith("YOUR_")) {
            throw new IllegalStateException(
                    "OpenRouter API key is not configured. Set openrouter.api.key in application.properties");
        }

        Map<String, Object> body = Map.of(
                "model", model,
                "messages", List.of(
                        Map.of("role", "system", "content", systemContent),
                        Map.of("role", "user", "content", userContent)
                )
        );

        RestClient client = restClientBuilder.build();

        String responseJson = client.post()
                .uri(CHAT_COMPLETIONS_URL)
                .contentType(MediaType.APPLICATION_JSON)
                .header("Authorization", "Bearer " + apiKey)
                .header("HTTP-Referer", "http://localhost:4200")
                .header("X-Title", "SmartPick AI Inventory")
                .body(body)
                .retrieve()
                .body(String.class);

        return extractReply(responseJson);
    }

    private String extractReply(String responseJson) {
        try {
            JsonNode root = objectMapper.readTree(responseJson);
            JsonNode choices = root.path("choices");
            if (choices.isArray() && !choices.isEmpty()) {
                String content = choices.get(0).path("message").path("content").asText("");
                if (!content.isBlank()) {
                    return content.trim();
                }
            }
            JsonNode error = root.path("error").path("message");
            if (!error.isMissingNode() && !error.asText().isBlank()) {
                throw new IllegalStateException("OpenRouter API error: " + error.asText());
            }
        } catch (IllegalStateException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to parse OpenRouter response: " + ex.getMessage());
        }
        throw new IllegalStateException("Empty response from OpenRouter API");
    }
}
