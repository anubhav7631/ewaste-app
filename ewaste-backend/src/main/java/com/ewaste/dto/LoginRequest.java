package com.ewaste.dto;

import lombok.Data;

// This class receives data from Angular login form
@Data
public class LoginRequest {
    private String email;
    private String password;
}
