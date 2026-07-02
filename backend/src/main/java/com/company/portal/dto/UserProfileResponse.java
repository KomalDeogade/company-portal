package com.company.portal.dto;

import java.util.List;

public record UserProfileResponse(
        String subject,
        String username,
        String fullName,
        String email,
        List<String> roles
) {
}
