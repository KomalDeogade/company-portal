package com.company.portal.service;

import com.company.portal.dto.TokenInfoResponse;
import org.springframework.security.core.Authentication;

public interface TokenService {

    TokenInfoResponse currentToken(Authentication authentication);
}
