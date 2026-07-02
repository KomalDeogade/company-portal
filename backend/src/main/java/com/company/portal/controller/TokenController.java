package com.company.portal.controller;

import com.company.portal.constants.ApiPaths;
import com.company.portal.dto.TokenInfoResponse;
import com.company.portal.service.TokenService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(ApiPaths.TOKENS)
public class TokenController {

    private final TokenService tokenService;

    public TokenController(TokenService tokenService) {
        this.tokenService = tokenService;
    }

    @GetMapping("/me")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'EMPLOYEE')")
    public TokenInfoResponse currentToken(Authentication authentication) {
        return tokenService.currentToken(authentication);
    }
}
