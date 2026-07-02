package com.company.portal.dto;

public record DashboardSummaryResponse(
        long totalUploadedModels,
        long totalStorageBytes,
        int currentUserRoles,
        String authenticatedUser,
        String authenticationProvider
) {
}
