package br.edu.ifrn.delacocina.service;

import br.edu.ifrn.delacocina.dto.*;
import br.edu.ifrn.delacocina.dto.ReceitaRequestDTO.ReceitaIngredienteRefDTO;
import br.edu.ifrn.delacocina.exception.InvalidRequestException;
import br.edu.ifrn.delacocina.exception.ResourceNotFoundException;
import br.edu.ifrn.delacocina.model.Categoria;
import br.edu.ifrn.delacocina.model.Ingrediente;
import br.edu.ifrn.delacocina.model.Receita;
import br.edu.ifrn.delacocina.model.ReceitaIngrediente;
import br.edu.ifrn.delacocina.repository.CategoriaRepository;
import br.edu.ifrn.delacocina.repository.IngredienteRepository;
import br.edu.ifrn.delacocina.repository.ReceitaRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.net.URI;
import java.net.URISyntaxException;
import java.text.Normalizer;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ThreadLocalRandom;
import java.util.function.Predicate;
import java.util.regex.Pattern;

@Service
public class CatalogoService {

    private static final String DEFAULT_INGREDIENTE_IMG = "/imagens/ingredientes/cebolla.webp";
    private static final String DEFAULT_RECEITA_IMG = "/imagens/receitas/pratos_principais.webp";
    private static final Pattern SAFE_ENTITY_PATH = Pattern.compile("^/(receita|ingrediente)/[a-z0-9_]+$");

    private final CategoriaRepository categoriaRepository;
    private final IngredienteRepository ingredienteRepository;
    private final ReceitaRepository receitaRepository;

    public CatalogoService(
            CategoriaRepository categoriaRepository,
            IngredienteRepository ingredienteRepository,
            ReceitaRepository receitaRepository
    ) {
        this.categoriaRepository = categoriaRepository;
        this.ingredienteRepository = ingredienteRepository;
        this.receitaRepository = receitaRepository;
    }

    @Transactional(readOnly = true)
    public BootstrapDTO getBootstrap() {
        return new BootstrapDTO(
                listCategorias(),
                listReceitas(null, null),
                listIngredientes()
        );
    }

    @Transactional(readOnly = true)
    public List<CategoriaDTO> listCategorias() {
        return categoriaRepository.findAll().stream()
                .map(CategoriaDTO::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ReceitaDTO> listReceitas(String q, String categoriaPath) {
        String normalizedQ = (q == null || q.isBlank()) ? null : q.trim();
        String normalizedCat = (categoriaPath == null || categoriaPath.isBlank()) ? null : categoriaPath.trim();
        return receitaRepository.search(normalizedQ, normalizedCat).stream()
                .map(ReceitaDTO::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public ReceitaDTO getReceitaById(Long id) {
        return ReceitaDTO.fromEntity(findReceita(id));
    }

    @Transactional(readOnly = true)
    public ReceitaDTO getReceitaByPath(String path) {
        Receita receita = receitaRepository.findByPath(path)
                .orElseThrow(() -> new ResourceNotFoundException("Receta no encontrada para path: " + path));
        return ReceitaDTO.fromEntity(receita);
    }

    @Transactional
    public ReceitaDTO createReceita(ReceitaRequestDTO req) {
        Receita receita = new Receita();
        applyReceitaRequest(receita, req, true);
        return ReceitaDTO.fromEntity(receitaRepository.save(receita));
    }

    @Transactional
    public ReceitaDTO updateReceita(Long id, ReceitaRequestDTO req) {
        Receita receita = findReceita(id);
        applyReceitaRequest(receita, req, false);
        return ReceitaDTO.fromEntity(receitaRepository.save(receita));
    }

    @Transactional
    public void deleteReceita(Long id) {
        Receita receita = findReceita(id);
        receitaRepository.delete(receita);
    }

    @Transactional(readOnly = true)
    public List<IngredienteDTO> listIngredientes() {
        return ingredienteRepository.findAll().stream()
                .map(IngredienteDTO::fromEntity)
                .toList();
    }

    @Transactional(readOnly = true)
    public IngredienteDTO getIngredienteById(Long id) {
        return IngredienteDTO.fromEntity(findIngrediente(id));
    }

    @Transactional(readOnly = true)
    public IngredienteDTO getIngredienteByPath(String path) {
        Ingrediente ingrediente = ingredienteRepository.findByPath(path)
                .orElseThrow(() -> new ResourceNotFoundException("Ingrediente no encontrado para path: " + path));
        return IngredienteDTO.fromEntity(ingrediente);
    }

    @Transactional
    public IngredienteDTO createIngrediente(IngredienteRequestDTO req) {
        String safeImg = sanitizeImageUrl(req.imagemURL(), DEFAULT_INGREDIENTE_IMG);
        String path = resolveUniquePath("/ingrediente/", req.path(), req.nome(), ingredienteRepository::existsByPath);
        Ingrediente ingrediente = new Ingrediente(req.nome().trim(), safeImg, path);
        return IngredienteDTO.fromEntity(ingredienteRepository.save(ingrediente));
    }

    @Transactional
    public IngredienteDTO updateIngrediente(Long id, IngredienteRequestDTO req) {
        Ingrediente ingrediente = findIngrediente(id);
        ingrediente.setNome(req.nome().trim());
        if (req.imagemURL() != null && !req.imagemURL().isBlank()) {
            ingrediente.setImagemURL(sanitizeImageUrl(req.imagemURL(), DEFAULT_INGREDIENTE_IMG));
        }
        return IngredienteDTO.fromEntity(ingredienteRepository.save(ingrediente));
    }

    @Transactional
    public void deleteIngrediente(Long id) {
        Ingrediente ingrediente = findIngrediente(id);
        receitaRepository.removeIngredienteFromAllReceitas(ingrediente.getId());
        ingredienteRepository.delete(ingrediente);
    }

    private void applyReceitaRequest(Receita receita, ReceitaRequestDTO req, boolean isNew) {
        Categoria categoria = resolveCategoria(req.categoria());
        receita.setNome(req.nome().trim());
        receita.setCategoria(categoria);
        receita.setDescricao(req.descricao().trim());
        receita.setTempoDePreparacao(req.tempoDePreparacao().trim());
        receita.setVisaoGeral(req.visaoGeral() == null ? req.descricao().trim() : req.visaoGeral().trim());
        receita.setPorcoes(req.porcoes());
        receita.setVideoId(req.videoId() == null ? "" : req.videoId().trim());

        if (isNew || (receita.getPath() == null || receita.getPath().isBlank())) {
            receita.setPath(resolveUniquePath("/receita/", req.path(), req.nome(), receitaRepository::existsByPath));
        }

        List<String> safeImages = new ArrayList<>();
        if (req.imagensURL() != null) {
            for (String url : req.imagensURL()) {
                if (url != null && !url.isBlank()) {
                    safeImages.add(sanitizeImageUrl(url, DEFAULT_RECEITA_IMG));
                }
            }
        }
        if (safeImages.isEmpty()) {
            safeImages.add(categoria.getFullImagemURL() != null ? categoria.getFullImagemURL() : DEFAULT_RECEITA_IMG);
        }
        receita.getImagensURL().clear();
        receita.getImagensURL().addAll(safeImages);

        replaceTrimmedList(receita.getPassos(), req.passos());
        replaceTrimmedList(receita.getSubstituicoes(), req.substituicoes());
        replaceTrimmedList(receita.getConselhos(), req.conselhos());

        receita.getIngredientes().clear();
        if (req.ingredientes() != null) {
            for (ReceitaIngredienteRefDTO ref : req.ingredientes()) {
                Ingrediente ingrediente = resolveIngredienteForReceita(ref.ingrediente());
                receita.getIngredientes().add(new ReceitaIngrediente(receita, ingrediente, ref.quantidade(), ref.medicao().trim()));
            }
        }
    }

    private void replaceTrimmedList(List<String> target, List<String> source) {
        target.clear();
        if (source == null) {
            return;
        }
        source.stream()
                .map(String::trim)
                .filter(item -> !item.isEmpty())
                .forEach(target::add);
    }

    private Categoria resolveCategoria(ReceitaRequestDTO.CategoriaRefDTO ref) {
        if (ref.path() != null && !ref.path().isBlank()) {
            var byPath = categoriaRepository.findByPath(ref.path().trim());
            if (byPath.isPresent()) {
                return byPath.get();
            }
        }
        if (ref.titulo() != null && !ref.titulo().isBlank()) {
            var byTitle = categoriaRepository.findByTituloIgnoreCase(ref.titulo().trim());
            if (byTitle.isPresent()) {
                return byTitle.get();
            }
        }
        throw new InvalidRequestException("Categoría no encontrada.");
    }

    private Ingrediente resolveIngredienteForReceita(ReceitaRequestDTO.IngredienteRefDTO ref) {
        if (ref.id() != null) {
            var byId = ingredienteRepository.findById(ref.id());
            if (byId.isPresent()) {
                return byId.get();
            }
        }
        if (ref.path() != null && !ref.path().isBlank()) {
            var byPath = ingredienteRepository.findByPath(ref.path().trim());
            if (byPath.isPresent()) {
                return byPath.get();
            }
        }
        if (ref.nome() != null && !ref.nome().isBlank()) {
            var byName = ingredienteRepository.findByNomeIgnoreCase(ref.nome().trim());
            if (byName.isPresent()) {
                return byName.get();
            }
            String safeImg = sanitizeImageUrl(ref.imagemURL(), DEFAULT_INGREDIENTE_IMG);
            String path = resolveUniquePath("/ingrediente/", ref.path(), ref.nome(), ingredienteRepository::existsByPath);
            return ingredienteRepository.save(new Ingrediente(ref.nome().trim(), safeImg, path));
        }
        throw new InvalidRequestException("Ingrediente inválido en la receta.");
    }

    private Receita findReceita(Long id) {
        return receitaRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Receta no encontrada con id: " + id));
    }

    private Ingrediente findIngrediente(Long id) {
        return ingredienteRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Ingrediente no encontrado con id: " + id));
    }

    private String sanitizeImageUrl(String rawUrl, String fallback) {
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

    private String resolveUniquePath(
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

    private String toSlug(String input) {
        String normalized = Normalizer.normalize(input, Normalizer.Form.NFD)
                .replaceAll("\\p{InCombiningDiacriticalMarks}+", "");
        String slug = normalized.toLowerCase(Locale.ROOT)
                .replaceAll("\\s+", "_")
                .replaceAll("[^a-z0-9_]", "");
        return slug.isEmpty() ? "item" : slug;
    }
}
