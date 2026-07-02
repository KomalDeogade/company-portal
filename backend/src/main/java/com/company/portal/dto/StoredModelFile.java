package com.company.portal.dto;

public record StoredModelFile(
        String storageKey,
        long sizeBytes,
        String checksumSha256
) {
}
