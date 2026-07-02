package com.company.portal.dto;

import java.time.Instant;
import java.util.List;

public record TokenInfoResponse(
        String subject,
        String issuer,
        String audience,
        Instant issuedAt,
        Instant expiresAt,
        List<String> roles
) {
}
