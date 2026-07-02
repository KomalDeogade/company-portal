package com.company.portal.dto;

import java.time.Instant;
import java.util.UUID;

public record BimFileResponse(
        UUID id,
        String originalFilename,
        String contentType,
        long sizeBytes,
        String checksumSha256,
        String uploadedBy,
        Instant uploadedAt,
        String downloadUrl
) {
}
