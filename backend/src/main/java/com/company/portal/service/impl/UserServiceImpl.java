package com.company.portal.service.impl;

import com.company.portal.dto.UserProfileResponse;
import com.company.portal.service.UserService;
import com.company.portal.util.JwtUtils;
import java.util.List;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    @Override
    public UserProfileResponse currentUser(Authentication authentication) {
        Jwt jwt = JwtUtils.jwt(authentication);
        return new UserProfileResponse(
                jwt.getSubject(),
                JwtUtils.username(jwt),
                JwtUtils.fullName(jwt),
                jwt.getClaimAsString("email"),
                JwtUtils.authorities(authentication)
        );
    }

    @Override
    public List<UserProfileResponse> usersVisibleToCurrentUser(Authentication authentication) {
        return List.of(currentUser(authentication));
    }
}
