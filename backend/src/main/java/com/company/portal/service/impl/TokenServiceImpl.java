package com.company.portal.service.impl;

import com.company.portal.dto.TokenInfoResponse;
import com.company.portal.service.TokenService;
import com.company.portal.util.JwtUtils;
import java.util.StringJoiner;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;

@Service
public class TokenServiceImpl implements TokenService {

    @Override
    public TokenInfoResponse currentToken(Authentication authentication) {
        Jwt jwt = JwtUtils.jwt(authentication);
        StringJoiner audience = new StringJoiner(",");
        jwt.getAudience().forEach(audience::add);

        return new TokenInfoResponse(
                jwt.getSubject(),
                jwt.getIssuer() == null ? null : jwt.getIssuer().toString(),
                audience.toString(),
                jwt.getIssuedAt(),
                jwt.getExpiresAt(),
                JwtUtils.authorities(authentication)
        );
    }
}
