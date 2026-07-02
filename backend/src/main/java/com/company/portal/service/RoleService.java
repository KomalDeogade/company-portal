package com.company.portal.service;

import com.company.portal.dto.RoleResponse;
import java.util.List;
import org.springframework.security.core.Authentication;

public interface RoleService {

    List<RoleResponse> currentUserRoles(Authentication authentication);
}
