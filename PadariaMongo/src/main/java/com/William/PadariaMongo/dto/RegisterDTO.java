package com.William.PadariaMongo.dto;

import com.William.PadariaMongo.infrastructure.role.UserRole;

public record RegisterDTO(
        String login,
        String password,
        UserRole role) {
}