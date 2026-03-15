package com.ewaste.dto;

import lombok.Data;

// Receives old password and new password from Angular
@Data
public class ChangePasswordRequest {
    private String oldPassword;
    private String newPassword;
}
