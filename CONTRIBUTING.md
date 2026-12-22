# Contributing to De La Cocina

Thank you for your interest in contributing to **De La Cocina**! This project began as an academic initiative at **IFRN** (Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte) by **Jose Vine** and **João Victor**, and evolved into a Full Stack open-source portfolio project powered by **Java 17 / Spring Boot** and **React 18 / TypeScript**.

## Development Workflow

1. Fork the repository and create a branch from `main`:
   - `feat/<short-description>` for new features
   - `fix/<short-description>` for bug fixes
   - `docs/<short-description>` for documentation updates
   - `security/<short-description>` for security hardening
2. Follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat: add pagination to receitas endpoint`
   - `fix: handle empty upload payload gracefully`
   - `test: cover YouTube URL extraction edge cases`
3. Keep pull requests focused, small, and linked to an issue when applicable.

## Coding Standards

### Backend (`backend/` — Java 17 / Spring Boot 3.4)
- Keep strict layered separation: `controller` -> `service` -> `repository` -> `model`.
- Expose immutable Java `record` DTOs at the API boundary; never expose JPA entities directly.
- Validate all incoming request payloads with Jakarta Bean Validation annotations (`@Valid`, `@NotBlank`, `@Size`, `@Email`, etc.).
- Throw domain exceptions handled centrally by `GlobalExceptionHandler` returning RFC 7807 `ProblemDetail`.
- Never leak stack traces, internal paths, or secrets in API responses or logs.

### Frontend (`src/` — React 18 / TypeScript / Vite)
- Centralize all HTTP calls in `src/lib/api.ts`; do not hardcode backend URLs inside components.
- Always pass dynamic image URLs through `safeImageUrl()` and YouTube video IDs through `extractYouTubeId()`.
- Preserve existing CSS Modules and design tokens unless the PR explicitly targets visual redesign.
- Avoid `dangerouslySetInnerHTML`, `innerHTML`, and unvalidated external URLs.
- Use vector icons (`lucide-react`) instead of text emojis in UI controls.

## Verification Checklist Before Opening a PR

Run both frontend and backend checks locally:

```bash
# Frontend
npm run lint
npm test
npm run build

# Backend (from backend/)
./mvnw test -B
```

On Windows PowerShell:

```powershell
cd backend
.\mvnw.cmd test -B
```

## Attribution

Please respect the academic origin of the project and preserve credits for original contributors (**Jose Vine** and **João Victor**) in documentation.
