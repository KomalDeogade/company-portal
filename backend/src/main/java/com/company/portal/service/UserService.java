package com.company.portal.service;

import com.company.portal.dto.UserProfileResponse;
import java.util.List;
import org.springframework.security.core.Authentication;

public interface UserService {

    UserProfileResponse currentUser(Authentication authentication);

    List<UserProfileResponse> usersVisibleToCurrentUser(Authentication authentication);
}
