package com.chatbot.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response payload for POST /api/chat
 * Example: { "response": "Recursion is when a function calls itself..." }
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatResponse {

    private String response;
}
