# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| `1.x` (`main`) | Yes |

## Reporting a Vulnerability

Please **do not** open a public GitHub issue for security vulnerabilities.

Instead, report potential issues privately through GitHub Security Advisories (**Security -> Report a vulnerability**) on this repository. Include:

- A clear description of the issue and affected component (frontend or backend)
- Steps to reproduce or a minimal proof of concept
- Potential impact and suggested remediation (if available)

We aim to acknowledge reports within **72 hours** and provide a status update or patch plan within **7 business days**.

## Security Controls Implemented

### Backend (`backend/` — Java 17 / Spring Boot)
- **Upload Hardening (`FileStorageService`):**
  - Allowlist of raster image MIME types (`image/jpeg`, `image/png`, `image/webp`, `image/gif`) and extensions.
  - Explicit rejection of active/executable types (`.svg`, `.html`, `.htm`, `.js`).
  - Magic-byte signature verification to prevent MIME spoofing.
  - Random UUID filenames and normalized path traversal guards (`targetPath.startsWith(uploadRoot)`).
  - Strict size limits (`5MB` per file, `10` files max per request).
- **Input Validation:** Jakarta Bean Validation across all DTOs, including YouTube `videoId` regex enforcement (`^([a-zA-Z0-9_-]{11})?$`) and image URL scheme validation (`javascript:`, `vbscript:`, and `data:image/svg+xml` blocked).
- **CORS Allowlist:** Configured via `APP_CORS_ALLOWED_ORIGINS` (no wildcard `*`).
- **HTTP Security Headers:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.
- **Safe Error Handling:** RFC 7807 `ProblemDetail` responses with stack traces disabled (`server.error.include-stacktrace=never`).
- **Secret Hygiene:** Database credentials and environment settings supplied exclusively via environment variables (`SPRING_DATASOURCE_*`, `.env.example`).
- **H2 Console Disabled by Default:** `spring.h2.console.enabled=false`.

### Frontend (`src/` — React / TypeScript)
- **URL Sanitization (`safeImageUrl`):** Rejects `javascript:`, `vbscript:`, protocol-relative URLs (`//...`), and `data:image/svg+xml`.
- **Embed Safety (`YouTubeIframe`):** Extracts and validates 11-character YouTube IDs via `extractYouTubeId()` and uses `https://www.youtube-nocookie.com/embed/...`.
- **Safe React Rendering:** No `dangerouslySetInnerHTML`, `innerHTML`, or `eval`.
- **Production Headers (`nginx.conf`):** Ships with CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy`.

## Known Scope Notes

This project is an educational/portfolio catalog application without authentication or user accounts. Before deploying publicly with untrusted write access, add authentication/authorization (e.g., Spring Security + OAuth2/JWT), rate limiting, and object storage (S3/R2) for uploads.
