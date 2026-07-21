package com.chatbot.ai.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Request payload for POST /api/summarize
 * "type" accepts: short | medium | detailed
 * Example: { "text": "...long article text...", "type": "short" }
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SummaryRequest {

    @NotBlank(message = "text must not be empty")
    private String text;

    @NotBlank(message = "type must not be empty")
    private String type;
}
