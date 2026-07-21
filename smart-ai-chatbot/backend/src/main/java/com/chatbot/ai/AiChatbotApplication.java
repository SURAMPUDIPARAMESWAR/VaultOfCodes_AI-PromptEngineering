package com.chatbot.ai;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Entry point for the Smart Conversational AI Chatbot backend.
 * Boots the embedded server and wires up the Spring context
 * (controllers, services, config) via component scanning.
 */
@SpringBootApplication
public class AiChatbotApplication {

    public static void main(String[] args) {
        SpringApplication.run(AiChatbotApplication.class, args);
    }
}
