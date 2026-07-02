package com.company.portal.security;

import com.company.portal.constants.SecurityConstants;
import java.util.Collection;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;
import org.springframework.core.convert.converter.Converter;
import org.springframework.security.authentication.AbstractAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;
import org.springframework.stereotype.Component;

@Component
public class JwtAuthConverter implements Converter<Jwt, AbstractAuthenticationToken> {

    @Override
    public AbstractAuthenticationToken convert(Jwt jwt) {
        return new JwtAuthenticationToken(jwt, extractAuthorities(jwt), resolvePrincipalName(jwt));
    }

    private Collection<GrantedAuthority> extractAuthorities(Jwt jwt) {
        Set<String> roles = new HashSet<>();
        roles.addAll(extractRealmRoles(jwt));
        roles.addAll(extractClientRoles(jwt));

        return roles.stream()
                .filter(role -> role != null && !role.isBlank())
                .map(this::toSpringRole)
                .map(SimpleGrantedAuthority::new)
                .collect(Collectors.toUnmodifiableSet());
    }

    private Set<String> extractRealmRoles(Jwt jwt) {
        Map<String, Object> realmAccess = jwt.getClaim(SecurityConstants.REALM_ACCESS);
        return extractRoles(realmAccess);
    }

    private Set<String> extractClientRoles(Jwt jwt) {
        Map<String, Object> resourceAccess = jwt.getClaim(SecurityConstants.RESOURCE_ACCESS);

        if (resourceAccess == null || resourceAccess.isEmpty()) {
            return Set.of();
        }

        Set<String> roles = new HashSet<>();
        resourceAccess.values().forEach(value -> {
            if (value instanceof Map<?, ?> clientAccess) {
                roles.addAll(extractRoles(clientAccess));
            }
        });
        return roles;
    }

    private Set<String> extractRoles(Map<?, ?> access) {
        if (access == null) {
            return Set.of();
        }

        Object roles = access.get(SecurityConstants.ROLES);
        if (!(roles instanceof Collection<?> roleCollection)) {
            return Set.of();
        }

        return roleCollection.stream()
                .filter(String.class::isInstance)
                .map(String.class::cast)
                .collect(Collectors.toSet());
    }

    private String toSpringRole(String role) {
        if (role.startsWith(SecurityConstants.ROLE_PREFIX)) {
            return role.toUpperCase();
        }
        return SecurityConstants.ROLE_PREFIX + role.toUpperCase();
    }

    private String resolvePrincipalName(Jwt jwt) {
        String preferredUsername = jwt.getClaimAsString("preferred_username");
        return preferredUsername == null || preferredUsername.isBlank()
                ? jwt.getSubject()
                : preferredUsername;
    }
}
