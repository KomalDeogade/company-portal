package com.company.portal.controller;

import com.company.portal.constants.ApiPaths;
import java.time.Instant;
import java.util.Map;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {

    @GetMapping(ApiPaths.HEALTH)
    public Map<String, Object> health() {
        return Map.of(
                "status", "UP",
                "service", "company-portal-backend",
                "timestamp", Instant.now()
        );
    }
}
