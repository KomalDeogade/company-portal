package com.company.portal.dto;

import org.springframework.core.io.Resource;

public record StoredFileResource(
        String originalFilename,
        String contentType,
        long sizeBytes,
        Resource resource
) {
}
