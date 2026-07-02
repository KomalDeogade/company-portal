package com.company.portal.util;

import com.company.portal.constants.SecurityConstants;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;

public final class JwtUtils {

    private JwtUtils() {
    }

    public static Jwt jwt(Authentication authentication) {
        Object principal = authentication.getPrincipal();
        if (principal instanceof Jwt jwt) {
            return jwt;
        }
        throw new IllegalArgumentException("Authenticated principal is not a JWT.");
    }

    public static String username(Jwt jwt) {
        String preferredUsername = jwt.getClaimAsString("preferred_username");
        return preferredUsername == null || preferredUsername.isBlank() ? jwt.getSubject() : preferredUsername;
    }

    public static String fullName(Jwt jwt) {
        String name = jwt.getClaimAsString("name");
        if (name != null && !name.isBlank()) {
            return name;
        }
        String givenName = jwt.getClaimAsString("given_name");
        String familyName = jwt.getClaimAsString("family_name");
        return List.of(nullToEmpty(givenName), nullToEmpty(familyName)).stream()
                .filter(part -> !part.isBlank())
                .collect(Collectors.joining(" "));
    }

    public static List<String> authorities(Authentication authentication) {
        return authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .map(authority -> authority.replaceFirst("^" + SecurityConstants.ROLE_PREFIX, ""))
                .sorted()
                .toList();
    }

    public static List<String> jwtRoles(Jwt jwt) {
        Set<String> roles = new HashSet<>();
        roles.addAll(extractRoles(jwt.getClaim(SecurityConstants.REALM_ACCESS)));

        Map<String, Object> resourceAccess = jwt.getClaim(SecurityConstants.RESOURCE_ACCESS);
        if (resourceAccess != null) {
            resourceAccess.values().forEach(value -> {
                if (value instanceof Map<?, ?> clientAccess) {
                    roles.addAll(extractRoles(clientAccess));
                }
            });
        }

        return roles.stream().sorted().toList();
    }

    private static Set<String> extractRoles(Map<?, ?> access) {
        if (access == null) {
            return Set.of();
        }
        Object roles = access.get(SecurityConstants.ROLES);
        if (!(roles instanceof Collection<?> collection)) {
            return Set.of();
        }
        return collection.stream()
                .filter(String.class::isInstance)
                .map(String.class::cast)
                .collect(Collectors.toSet());
    }

    private static String nullToEmpty(String value) {
        return value == null ? "" : value;
    }
}
