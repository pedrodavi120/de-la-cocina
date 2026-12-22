package br.edu.ifrn.delacocina.service;

import org.springframework.stereotype.Service;

import java.text.Normalizer;
import java.util.Locale;
import java.util.concurrent.ThreadLocalRandom;
import java.util.function.Predicate;
import java.util.regex.Pattern;

@Service
public class SlugService {

    private static final Pattern SAFE_ENTITY_PATH = Pattern.compile("^/(receita|ingrediente)/[a-z0-9_]+$");

    public String resolveUniquePath(
            String prefix,
            String providedPath,
            String name,
            Predicate<String> existsByPath
    ) {
        if (providedPath != null
                && providedPath.startsWith(prefix)
                && SAFE_ENTITY_PATH.matcher(providedPath).matches()
                && !existsByPath.test(providedPath)) {
            return providedPath;
        }
        String slug = toSlug(name);
        String candidate;
        do {
            candidate = prefix + slug + ThreadLocalRandom.current().nextInt(100000, 999999);
        } while (existsByPath.test(candidate));
        return candidate;
    }

    public String toSlug(String input) {
        if (input == null) {
            return "item";
        }
        String normalized = Normalizer.normalize(input, Normalizer.Form.NFD)
                .replaceAll("\\p{InCombiningDiacriticalMarks}+", "");
        String slug = normalized.toLowerCase(Locale.ROOT)
                .replaceAll("\\s+", "_")
                .replaceAll("[^a-z0-9_]", "");
        return slug.isEmpty() ? "item" : slug;
    }
}
