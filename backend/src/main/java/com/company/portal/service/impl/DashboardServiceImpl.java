package com.company.portal.service.impl;

import com.company.portal.dto.DashboardSummaryResponse;
import com.company.portal.repository.BimFileRepository;
import com.company.portal.service.DashboardService;
import com.company.portal.util.JwtUtils;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final BimFileRepository bimFileRepository;

    public DashboardServiceImpl(BimFileRepository bimFileRepository) {
        this.bimFileRepository = bimFileRepository;
    }

    @Override
    public DashboardSummaryResponse summary(Authentication authentication) {
        long totalStorageBytes = bimFileRepository.findAll().stream()
                .mapToLong(file -> file.getSizeBytes())
                .sum();

        return new DashboardSummaryResponse(
                bimFileRepository.count(),
                totalStorageBytes,
                JwtUtils.authorities(authentication).size(),
                JwtUtils.username(JwtUtils.jwt(authentication)),
                "KEYCLOAK"
        );
    }
}
