package com.company.portal.service;

import com.company.portal.dto.DashboardSummaryResponse;
import org.springframework.security.core.Authentication;

public interface DashboardService {

    DashboardSummaryResponse summary(Authentication authentication);
}
