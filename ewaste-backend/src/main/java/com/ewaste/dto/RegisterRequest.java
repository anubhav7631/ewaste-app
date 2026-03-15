package com.ewaste.dto;

import lombok.Data;

// This class receives data from Angular register form
@Data
public class RegisterRequest {
    private String name;
    private String email;
    private String password;
    private String phone;
    private String role;   // USER or ADMIN
}
