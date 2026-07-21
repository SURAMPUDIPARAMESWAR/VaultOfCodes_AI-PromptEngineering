package com.chatbot.ai.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.web.reactive.function.client.WebClientResponseException;

import java.util.List;
import java.util.Map;

/**
 * Central service responsible for all communication with the Groq API
 * (an OpenAI-compatible chat completions endpoint).
 *
 * Every feature of the app (chat, summarizer, story generator) is
 * implemented by sending a specially-crafted "system + user" prompt
 * to the same underlying chat completions endpoint.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AIService {

    private final WebClient webClient;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @Value("${groq.api.key}")
    private String groqApiKey;

    @Value("${groq.api.url}")
    private String groqApiUrl;

    @Value("${groq.api.model}")
    private String groqModel;

    // ---------------------------------------------------------------
    // 1) Conversational Chat
    // ---------------------------------------------------------------
    public String getChatResponse(String userMessage) {
        String systemPrompt = "You are a helpful, friendly, and knowledgeable AI assistant. " +
                "Answer clearly and concisely. Use Markdown formatting (headings, lists, code blocks) " +
                "where it improves readability.";
        return callGroq(systemPrompt, userMessage);
    }

    // ---------------------------------------------------------------
    // 2) Text Summarizer
    // ---------------------------------------------------------------
    public String getSummary(String text, String type) {
        String lengthInstruction = switch (type == null ? "" : type.toLowerCase()) {
            case "short" -> "Summarize the text in 2-3 concise sentences.";
            case "detailed" -> "Provide a detailed, thorough summary covering all key points, " +
                    "organized into clear paragraphs or bullet points.";
            case "medium" -> "Summarize the text in a single well-structured paragraph (5-7 sentences).";
            default -> "Summarize the text in a well-structured paragraph.";
        };

        String systemPrompt = "You are an expert text summarizer. " + lengthInstruction +
                " Respond using Markdown formatting where appropriate. Do not add extra commentary " +
                "outside of the summary itself.";

        return callGroq(systemPrompt, "Summarize the following text:\n\n" + text);
    }

    // ---------------------------------------------------------------
    // 3) Story Generator
    // ---------------------------------------------------------------
    public String getStory(String genre, String theme, String characters, String length) {
        String systemPrompt = "You are a highly creative professional story writer. " +
                "Write an engaging, well-structured story formatted in Markdown with a clear title, " +
                "narrative arc, and satisfying ending.";

        String lengthGuidance = switch (length == null ? "" : length.toLowerCase()) {
            case "short" -> "Keep the story short, around 150-250 words.";
            case "long" -> "Write a longer, more elaborate story, around 600-900 words.";
            default -> "Write a medium-length story, around 300-500 words.";
        };

        String userPrompt = String.format(
                "Write a creative story with the following details:\n" +
                        "- Genre: %s\n" +
                        "- Theme: %s\n" +
                        "- Main Characters: %s\n" +
                        "- Length guidance: %s",
                genre, theme, characters, lengthGuidance
        );

        return callGroq(systemPrompt, userPrompt);
    }

    // ---------------------------------------------------------------
    // Core Groq API caller (OpenAI-compatible /chat/completions)
    // ---------------------------------------------------------------
    private String callGroq(String systemPrompt, String userPrompt) {
        Map<String, Object> requestBody = Map.of(
                "model", groqModel,
                "messages", List.of(
                        Map.of("role", "system", "content", systemPrompt),
                        Map.of("role", "user", "content", userPrompt)
                ),
                "temperature", 0.7
        );

        try {
            String rawResponse = webClient.post()
                    .uri(groqApiUrl)
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + groqApiKey)
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();

            return extractContent(rawResponse);

        } catch (WebClientResponseException e) {
            log.error("Groq API returned an error: {} - {}", e.getStatusCode(), e.getResponseBodyAsString());
            throw new RuntimeException("The AI service returned an error. Please try again shortly.");
        } catch (Exception e) {
            log.error("Unexpected error while calling Groq API", e);
            throw new RuntimeException("Unable to reach the AI service right now. Please try again later.");
        }
    }

    /**
     * Parses the OpenAI-compatible response JSON and extracts
     * choices[0].message.content
     */
    private String extractContent(String rawResponse) {
        try {
            JsonNode root = objectMapper.readTree(rawResponse);
            JsonNode contentNode = root.path("choices").path(0).path("message").path("content");
            if (contentNode.isMissingNode()) {
                throw new RuntimeException("Malformed response from AI service.");
            }
            return contentNode.asText().trim();
        } catch (Exception e) {
            log.error("Failed to parse Groq API response: {}", rawResponse, e);
            throw new RuntimeException("Failed to parse AI response.");
        }
    }
}
