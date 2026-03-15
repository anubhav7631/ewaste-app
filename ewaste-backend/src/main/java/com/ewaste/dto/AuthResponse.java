package com.ewaste.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

// This is what we send back to Angular after login or register
@Data
@AllArgsConstructor
public class AuthResponse {
    private String token;
    private String name;
    private String email;
    private String role;
    private String message;
}
