package com.company.portal.dto;

public record FileUploadResponse(
        String message,
        BimFileResponse file
) {
}
