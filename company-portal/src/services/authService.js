import { jwtDecode } from "jwt-decode";

import { AUTH_TOKEN_KEY } from "../config/constants";
import keycloak from "../config/keycloak";

class AuthService {
  initialized = false;

  async init() {
    if (this.initialized) {
      return keycloak.authenticated;
    }

    try {
      const authenticated = await keycloak.init({
        onLoad: "check-sso",
        pkceMethod: "S256",
        checkLoginIframe: false,
      });

      this.initialized = true;

      if (keycloak.token) {
        this.saveToken(keycloak.token);
      }

      keycloak.onTokenExpired = () => {
        this.getValidToken().catch(() => this.removeToken());
      };

      return authenticated;
    } catch {
      this.initialized = true;
      return false;
    }
  }

  login() {
    return keycloak.login();
  }

  logout() {
    this.removeToken();
    return keycloak.logout({
      redirectUri: window.location.origin,
    });
  }

  async getValidToken() {
    if (!keycloak.authenticated) {
      const storedToken = this.getToken();

      if (!storedToken || this.isTokenExpired()) {
        this.removeToken();
        return null;
      }

      return storedToken;
    }

    await keycloak.updateToken(30);

    if (keycloak.token) {
      this.saveToken(keycloak.token);
    }

    return keycloak.token || null;
  }

  getToken() {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  }

  saveToken(token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  }

  removeToken() {
    localStorage.removeItem(AUTH_TOKEN_KEY);
  }

  getTokenPayload() {
    const token = this.getToken();

    if (!token) {
      return null;
    }

    try {
      return jwtDecode(token);
    } catch {
      return null;
    }
  }

  isTokenExpired() {
    const payload = this.getTokenPayload();

    if (!payload?.exp) {
      return true;
    }

    return payload.exp * 1000 <= Date.now();
  }

  isAuthenticated() {
    return Boolean(keycloak.authenticated || (!!this.getToken() && !this.isTokenExpired()));
  }

  getUser() {
    const payload = keycloak.tokenParsed || this.getTokenPayload();

    if (!payload) {
      return null;
    }

    return {
      subject: payload.sub,
      username: payload.preferred_username,
      preferred_username: payload.preferred_username,
      fullName: payload.name,
      email: payload.email,
      roles: payload.realm_access?.roles || [],
    };
  }

}

export default new AuthService();
