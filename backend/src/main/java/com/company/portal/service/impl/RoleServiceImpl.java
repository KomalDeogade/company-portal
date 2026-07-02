package com.company.portal.service.impl;

import com.company.portal.dto.RoleResponse;
import com.company.portal.service.RoleService;
import com.company.portal.util.JwtUtils;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;

@Service
public class RoleServiceImpl implements RoleService {

    @Override
    public List<RoleResponse> currentUserRoles(Authentication authentication) {
        Jwt jwt = JwtUtils.jwt(authentication);
        return JwtUtils.jwtRoles(jwt).stream()
                .map(role -> new RoleResponse(role, "KEYCLOAK_JWT"))
                .toList();
    }
}
