package com.company.portal.controller;

import com.company.portal.constants.ApiPaths;
import com.company.portal.dto.UserProfileResponse;
import com.company.portal.service.UserService;
import java.util.List;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping(ApiPaths.USERS)
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'EMPLOYEE')")
    public UserProfileResponse currentUser(Authentication authentication) {
        return userService.currentUser(authentication);
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public List<UserProfileResponse> users(Authentication authentication) {
        return userService.usersVisibleToCurrentUser(authentication);
    }
}
