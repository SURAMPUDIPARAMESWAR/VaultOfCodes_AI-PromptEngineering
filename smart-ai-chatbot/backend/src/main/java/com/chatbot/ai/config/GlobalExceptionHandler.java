package com.chatbot.ai.config;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.HashMap;
import java.util.Map;

/**
 * Centralized handler for validation errors (e.g. blank "message" field)
 * so the frontend always receives a predictable JSON error shape:
 * { "error": "message: message must not be empty" }
 */
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, String>> handleValidationErrors(MethodArgumentNotValidException ex) {
        StringBuilder message = new StringBuilder();
        ex.getBindingResult().getFieldErrors().forEach(err ->
                message.append(err.getField()).append(": ").append(err.getDefaultMessage()).append("; ")
        );

        Map<String, String> body = new HashMap<>();
        body.put("error", message.toString().trim());
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(body);
    }
}
