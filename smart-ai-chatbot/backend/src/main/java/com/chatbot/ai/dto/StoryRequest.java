package com.chatbot.ai.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Request payload for POST /api/story
 * Example:
 * {
 *   "genre": "Fantasy",
 *   "theme": "Friendship",
 *   "characters": "Alex, Luna",
 *   "length": "Medium"
 * }
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StoryRequest {

    @NotBlank(message = "genre must not be empty")
    private String genre;

    @NotBlank(message = "theme must not be empty")
    private String theme;

    @NotBlank(message = "characters must not be empty")
    private String characters;

    @NotBlank(message = "length must not be empty")
    private String length;
}
