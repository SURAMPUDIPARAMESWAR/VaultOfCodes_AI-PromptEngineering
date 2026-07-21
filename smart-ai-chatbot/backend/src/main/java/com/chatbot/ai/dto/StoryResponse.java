package com.chatbot.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response payload for POST /api/story
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class StoryResponse {

    private String story;
}
