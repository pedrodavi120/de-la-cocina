package br.edu.ifrn.delacocina.service;

import br.edu.ifrn.delacocina.exception.InvalidRequestException;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.URISyntaxException;
import java.util.Locale;

@Service
public class UrlValidationService {

    public String sanitizeImageUrl(String rawUrl, String fallback) {
        if (rawUrl == null || rawUrl.isBlank()) {
            return fallback;
        }
        String trimmed = rawUrl.trim();
        String lower = trimmed.toLowerCase(Locale.ROOT);
        if (lower.startsWith("javascript:") || lower.startsWith("vbscript:") || lower.startsWith("data:image/svg")) {
            throw new InvalidRequestException("URL de imagen no permitida por seguridad.");
        }
        if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
            return trimmed;
        }
        if (lower.startsWith("data:image/png;base64,")
                || lower.startsWith("data:image/jpeg;base64,")
                || lower.startsWith("data:image/jpg;base64,")
                || lower.startsWith("data:image/webp;base64,")
                || lower.startsWith("data:image/gif;base64,")) {
            return trimmed;
        }

        try {
            URI uri = new URI(trimmed);
            String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase(Locale.ROOT);
            String host = uri.getHost() == null ? "" : uri.getHost().toLowerCase(Locale.ROOT);
            if ("https".equals(scheme) && !host.isEmpty()) {
                return trimmed;
            }
            if ("http".equals(scheme) && ("localhost".equals(host) || "127.0.0.1".equals(host))) {
                return trimmed;
            }
        } catch (URISyntaxException e) {
            throw new InvalidRequestException("URL de imagen malformada.");
        }

        throw new InvalidRequestException("Esquema de URL de imagen no permitido.");
    }
}
