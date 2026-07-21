package com.chatbot.ai.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Response payload for POST /api/summarize
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SummaryResponse {

    private String summary;
}
