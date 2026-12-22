package br.edu.ifrn.delacocina.config;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;

/**
 * Optional API-Key guard for mutating catalog & upload endpoints.
 * When APP_WRITE_API_KEY is configured, POST/PUT/DELETE requests on
 * /api/v1/receitas, /api/v1/ingredientes, and /api/v1/uploads must send
 * a matching X-API-Key header (verified with constant-time comparison).
 */
@Component
public class WriteApiKeyFilter extends OncePerRequestFilter {

    private static final Logger log = LoggerFactory.getLogger(WriteApiKeyFilter.class);
    private static final String HEADER_NAME = "X-API-Key";

    private final byte[] expectedKeyBytes;
    private final boolean enabled;

    public WriteApiKeyFilter(@Value("${app.security.write-api-key:}") String configuredKey) {
        String trimmed = configuredKey == null ? "" : configuredKey.trim();
        this.enabled = !trimmed.isEmpty();
        this.expectedKeyBytes = trimmed.getBytes(StandardCharsets.UTF_8);
        if (!this.enabled) {
            log.warn("APP_WRITE_API_KEY no configurada: operaciones de escritura abiertas (modo demo/local). Configure APP_WRITE_API_KEY en producción.");
        }
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) {
        if (!enabled) {
            return true;
        }
        String method = request.getMethod();
        if ("GET".equalsIgnoreCase(method) || "HEAD".equalsIgnoreCase(method) || "OPTIONS".equalsIgnoreCase(method)) {
            return true;
        }
        String uri = request.getRequestURI();
        // Public contact form stays open (protected by RateLimitFilter)
        return uri.startsWith("/api/v1/contato")
                || !(uri.startsWith("/api/v1/receitas")
                || uri.startsWith("/api/v1/ingredientes")
                || uri.startsWith("/api/v1/uploads"));
    }

    @Override
    protected void doFilterInternal(
            HttpServletRequest request,
            HttpServletResponse response,
            FilterChain filterChain
    ) throws ServletException, IOException {
        String providedKey = request.getHeader(HEADER_NAME);
        if (providedKey == null || providedKey.isBlank()) {
            rejectUnauthorized(response);
            return;
        }
        byte[] providedBytes = providedKey.trim().getBytes(StandardCharsets.UTF_8);
        if (!MessageDigest.isEqual(expectedKeyBytes, providedBytes)) {
            rejectUnauthorized(response);
            return;
        }
        filterChain.doFilter(request, response);
    }

    private void rejectUnauthorized(HttpServletResponse response) throws IOException {
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType(MediaType.APPLICATION_PROBLEM_JSON_VALUE);
        response.getWriter().write(
                "{\"title\":\"No autorizado\",\"status\":401,\"detail\":\"Se requiere una clave X-API-Key válida para esta operación.\"}"
        );
    }
}
