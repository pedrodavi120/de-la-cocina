# Security Best Practices Report — De La Cocina

## Executive Summary

A security review was conducted across both the **React 18 / TypeScript frontend** (`src/`, `nginx.conf`, `Dockerfile`, `docker-compose.yml`) and the **Java 17 / Spring Boot 3.4 backend** (`backend/src/main/`). No hardcoded secrets, `dangerouslySetInnerHTML`, `innerHTML`, `eval`, or SQL injection sinks were found. Several defense-in-depth findings were identified and **remediated immediately** during finalization; architectural items outside the scope of this unauthenticated educational/portfolio catalog are clearly documented below.

---

## High Findings

### SEC-001 — Unauthenticated Mutating, Upload & Contact Endpoints *(Mitigated)*
- **Impact:** Any unauthenticated client reaching the API could alter/delete catalog data, spam contact messages, or consume disk space via repeated uploads.
- **Locations:**
  - `backend/src/main/java/br/edu/ifrn/delacocina/config/WriteApiKeyFilter.java`
  - `backend/src/main/java/br/edu/ifrn/delacocina/config/RateLimitFilter.java`
- **Remediation Applied:**
  - Added `RateLimitFilter` (sliding-window per-IP rate limiting returning HTTP `429` + `Retry-After` on mutating endpoints, uploads, and contact submissions).
  - Added `WriteApiKeyFilter` (when `APP_WRITE_API_KEY` is set, requires constant-time-validated `X-API-Key` header for `POST`/`PUT`/`DELETE` on recipes, ingredients, and uploads; never embedded in the frontend bundle).
  - Added Flyway migration `V1__initial_schema.sql` with `spring.jpa.hibernate.ddl-auto=validate`.
- **Remaining Production Note:** For multi-user deployments, upgrade from shared `X-API-Key` to per-user OAuth2/JWT and move uploads to object storage (S3/R2).

---

## Medium Findings

### SEC-002 — Nginx `add_header` Override Drops Security Headers on Static Assets *(Fixed)*
- **Location:** `nginx.conf` (lines 8–26)
- **Issue:** In Nginx, defining `add_header Cache-Control` inside a child `location` block clears all parent `add_header` directives.
- **Remediation Applied:** Explicitly repeated `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy` inside the static assets `location` block.

### SEC-003 — Permissive Production CSP & Localhost Origin *(Noted for Edge Config)*
- **Location:** `nginx.conf` (line 12)
- **Issue:** Includes `'unsafe-inline'` in `style-src` and `http://localhost:8080` / broad `https:` for local Docker preview compatibility.
- **Status:** Acceptable for local Docker Compose preview; tighten `img-src` and `connect-src` to exact production API/media origins at edge/reverse-proxy deployment time.

### SEC-004 — Unsanitized SearchBar Image Sink, Weak Nested DTO & Path Validation *(Fixed)*
- **Locations:**
  - `src/components/searchBar/SearchBar.tsx` (line 115)
  - `backend/src/main/java/br/edu/ifrn/delacocina/dto/ReceitaRequestDTO.java` (lines 14–15, 32–34, 50–64)
  - `backend/src/main/java/br/edu/ifrn/delacocina/service/CatalogoService.java` (lines 260–315)
- **Remediation Applied:**
  - Wrapped `SearchBar.tsx` image `src` with `safeImageUrl()`.
  - Added `@Valid`, `@Size`, `@Positive`, and path regex `^/(receita|ingrediente)/[a-z0-9_]+$` on nested DTOs.
  - Updated `CatalogoService` to parse URLs via `java.net.URI` and enforce path regex before accepting client-supplied slugs.

### SEC-005 — Upload Magic-Byte Read, MIME/Extension Mismatch & `/uploads/**` Sandbox *(Fixed)*
- **Locations:**
  - `backend/src/main/java/br/edu/ifrn/delacocina/service/FileStorageService.java` (lines 20–32, 74–112)
  - `backend/src/main/java/br/edu/ifrn/delacocina/config/SecurityHeadersFilter.java` (lines 25–27)
- **Remediation Applied:**
  - Switched from `is.read(header)` to `is.readNBytes(12)`.
  - Enforced strict MIME-to-extension matching (e.g., `image/png` rejects `.jpg`).
  - Added `Content-Security-Policy: default-src 'none'; sandbox` on `/uploads/**` responses.

### SEC-006 — Weak Postgres Default Password & All-Interface Binding *(Fixed)*
- **Location:** `docker-compose.yml` (lines 8, 29, 41–44)
- **Remediation Applied:**
  - Bound container ports to `127.0.0.1` (`8080`, `8088`, `5432`).
  - Replaced hardcoded fallback password with fail-fast `${POSTGRES_PASSWORD:?...}`.
  - Wired `SPRING_PROFILES_ACTIVE` and `SPRING_DATASOURCE_*` env variables into `backend`.

---

## Low Findings

### SEC-007 — Frontend Container Runs Nginx as Root *(Noted)*
- **Location:** `Dockerfile` (lines 18–23)
- **Recommendation:** Switch to `nginxinc/nginx-unprivileged:1.27-alpine` (listening on port 8080) for hardened production Kubernetes/container deployments.

### SEC-008 — Production Profile Defaults, Swagger Exposure & Error Detail Reflection *(Fixed)*
- **Locations:**
  - `backend/src/main/resources/application-prod.properties` (lines 6–9)
  - `backend/src/main/java/br/edu/ifrn/delacocina/controller/GlobalExceptionHandler.java` (lines 22–28, 63–65)
- **Remediation Applied:**
  - Disabled `springdoc` API docs/Swagger UI in `application-prod.properties`.
  - Changed `prod` `spring.jpa.hibernate.ddl-auto` default to `validate`.
  - Replaced reflected 404 exception message with a static safe message and removed full stack-trace logging from the generic exception handler.

### SEC-009 — Unmaintained `react-beautiful-dnd` & Object URL Cleanup *(Noted)*
- **Locations:** `package.json`, upload form components
- **Recommendation:** Plan migration from `react-beautiful-dnd` (`^13.1.1`) to `@dnd-kit`, and revoke preview `blob:` URLs via `URL.revokeObjectURL()`.

---

## Verified Controls Passed

- Zero `dangerouslySetInnerHTML`, `innerHTML`, `eval`, `postMessage`, or hardcoded secrets.
- `target="_blank"` external links include `rel="noopener noreferrer"`.
- `YouTubeIframe` validates strict 11-character IDs and uses `https://www.youtube-nocookie.com/embed/...`.
- `safeImageUrl` blocks `javascript:`, `vbscript:`, `data:image/svg+xml`, and protocol-relative `//` URLs.
- Upload handler enforces MIME allowlist, extension match, magic bytes, UUID filenames, 5 MB / 10-file limits, and normalized path containment.
- Parameterized JPQL queries in `ReceitaRepository`.
- Explicit CORS origin allowlist in `CorsConfig` (legacy `/upload` endpoint removed).
- `spring.h2.console.enabled=false`, `server.error.include-stacktrace=never`, `management.endpoint.health.show-details=never`.
- Non-root runtime user in `backend/Dockerfile`.
