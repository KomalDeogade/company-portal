# Company Portal Backend

Spring Boot backend for the Company Portal BIM application.

## Runtime

- Java 21
- Maven 3.9+
- Keycloak realm: `company-portal`
- Default API port: `8081`

## Key Environment Variables

```text
KEYCLOAK_ISSUER_URI=http://localhost:8080/realms/company-portal
BIM_STORAGE_PATH=./storage/ifc
```

## Local Run

```text
mvn spring-boot:run
```

## API Documentation

```text
http://localhost:8081/swagger-ui.html
```

## Main APIs

- `GET /api/health`
- `GET /api/dashboard/summary`
- `GET /api/users`
- `GET /api/users/me`
- `GET /api/profile`
- `GET /api/roles`
- `GET /api/tokens/me`
- `POST /api/models/upload`
- `GET /api/models`
- `GET /api/models/{id}`
- `GET /api/models/{id}/download`
- `DELETE /api/models/{id}`
- `POST /api/bim/files`
- `GET /api/bim/files`
- `GET /api/bim/files/{id}`
- `GET /api/bim/files/{id}/download`
- `DELETE /api/bim/files/{id}`
