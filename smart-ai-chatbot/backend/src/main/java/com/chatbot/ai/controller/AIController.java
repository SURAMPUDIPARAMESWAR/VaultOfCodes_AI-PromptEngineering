package com.chatbot.ai.controller;

import com.chatbot.ai.dto.*;
import com.chatbot.ai.service.AIService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * REST controller exposing all AI-powered endpoints consumed by the
 * React frontend:
 *   POST /api/chat       -> conversational chat
 *   POST /api/summarize  -> text summarization
 *   POST /api/story      -> creative story generation
 */
@Slf4j
@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
public class AIController {

    private final AIService aiService;

    @PostMapping("/chat")
    public ResponseEntity<?> chat(@Valid @RequestBody ChatRequest request) {
        try {
            String response = aiService.getChatResponse(request.getMessage());
            return ResponseEntity.ok(new ChatResponse(response));
        } catch (Exception e) {
            log.error("Error in /api/chat", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PostMapping("/summarize")
    public ResponseEntity<?> summarize(@Valid @RequestBody SummaryRequest request) {
        try {
            String summary = aiService.getSummary(request.getText(), request.getType());
            return ResponseEntity.ok(new SummaryResponse(summary));
        } catch (Exception e) {
            log.error("Error in /api/summarize", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    @PostMapping("/story")
    public ResponseEntity<?> story(@Valid @RequestBody StoryRequest request) {
        try {
            String story = aiService.getStory(
                    request.getGenre(),
                    request.getTheme(),
                    request.getCharacters(),
                    request.getLength()
            );
            return ResponseEntity.ok(new StoryResponse(story));
        } catch (Exception e) {
            log.error("Error in /api/story", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(new ErrorResponse(e.getMessage()));
        }
    }

    /**
     * Simple inline error DTO record for consistent error responses.
     */
    private record ErrorResponse(String error) {}
}
