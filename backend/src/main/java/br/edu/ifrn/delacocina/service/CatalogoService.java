package br.edu.ifrn.delacocina.service;

import br.edu.ifrn.delacocina.dto.*;
import br.edu.ifrn.delacocina.dto.ReceitaRequestDTO.ReceitaIngredienteRefDTO;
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

import java.text.Normalizer;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class CatalogoService {

    private static final String DEFAULT_INGREDIENTE_IMG = "/imagens/ingredientes/cebolla.webp";
    private static final String DEFAULT_RECEITA_IMG = "/imagens/receitas/pratos_principais.webp";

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
        Receita r = receitaRepository.findByPath(path)
                .orElseThrow(() -> new ResourceNotFoundException("Receta no encontrada para path: " + path));
        return ReceitaDTO.fromEntity(r);
    }

    @Transactional
    public ReceitaDTO createReceita(ReceitaRequestDTO req) {
        Receita r = new Receita();
        applyReceitaRequest(r, req, true);
        return ReceitaDTO.fromEntity(receitaRepository.save(r));
    }

    @Transactional
    public ReceitaDTO updateReceita(Long id, ReceitaRequestDTO req) {
        Receita r = findReceita(id);
        applyReceitaRequest(r, req, false);
        return ReceitaDTO.fromEntity(receitaRepository.save(r));
    }

    @Transactional
    public void deleteReceita(Long id) {
        Receita r = findReceita(id);
        receitaRepository.delete(r);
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
        Ingrediente i = ingredienteRepository.findByPath(path)
                .orElseThrow(() -> new ResourceNotFoundException("Ingrediente no encontrado para path: " + path));
        return IngredienteDTO.fromEntity(i);
    }

    @Transactional
    public IngredienteDTO createIngrediente(IngredienteRequestDTO req) {
        String safeImg = sanitizeImageUrl(req.imagemURL(), DEFAULT_INGREDIENTE_IMG);
        String path = resolveUniqueIngredientePath(req.path(), req.nome());
        Ingrediente ing = new Ingrediente(req.nome().trim(), safeImg, path);
        return IngredienteDTO.fromEntity(ingredienteRepository.save(ing));
    }

    @Transactional
    public IngredienteDTO updateIngrediente(Long id, IngredienteRequestDTO req) {
        Ingrediente ing = findIngrediente(id);
        ing.setNome(req.nome().trim());
        if (req.imagemURL() != null && !req.imagemURL().isBlank()) {
            ing.setImagemURL(sanitizeImageUrl(req.imagemURL(), DEFAULT_INGREDIENTE_IMG));
        }
        return IngredienteDTO.fromEntity(ingredienteRepository.save(ing));
    }

    @Transactional
    public void deleteIngrediente(Long id) {
        Ingrediente ing = findIngrediente(id);
        receitaRepository.removeIngredienteFromAllReceitas(ing.getId());
        ingredienteRepository.delete(ing);
    }

    private void applyReceitaRequest(Receita r, ReceitaRequestDTO req, boolean isNew) {
        Categoria categoria = resolveCategoria(req.categoria());
        r.setNome(req.nome().trim());
        r.setCategoria(categoria);
        r.setDescricao(req.descricao().trim());
        r.setTempoDePreparacao(req.tempoDePreparacao().trim());
        r.setVisaoGeral(req.visaoGeral() == null ? req.descricao().trim() : req.visaoGeral().trim());
        r.setPorcoes(req.porcoes());
        r.setVideoId(req.videoId() == null ? "" : req.videoId().trim());

        if (isNew || (r.getPath() == null || r.getPath().isBlank())) {
            r.setPath(resolveUniqueReceitaPath(req.path(), req.nome()));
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
        r.getImagensURL().clear();
        r.getImagensURL().addAll(safeImages);

        r.getPassos().clear();
        if (req.passos() != null) {
            req.passos().stream()
                    .map(String::trim)
                    .filter(s -> !s.isEmpty())
                    .forEach(r.getPassos()::add);
        }

        r.getSubstituicoes().clear();
        if (req.substituicoes() != null) {
            req.substituicoes().stream()
                    .map(String::trim)
                    .filter(s -> !s.isEmpty())
                    .forEach(r.getSubstituicoes()::add);
        }

        r.getConselhos().clear();
        if (req.conselhos() != null) {
            req.conselhos().stream()
                    .map(String::trim)
                    .filter(s -> !s.isEmpty())
                    .forEach(r.getConselhos()::add);
        }

        r.getIngredientes().clear();
        if (req.ingredientes() != null) {
            for (ReceitaIngredienteRefDTO ref : req.ingredientes()) {
                Ingrediente ing = resolveIngredienteForReceita(ref.ingrediente());
                r.getIngredientes().add(new ReceitaIngrediente(r, ing, ref.quantidade(), ref.medicao().trim()));
            }
        }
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
        throw new IllegalArgumentException("Categoría no encontrada.");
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
            String path = resolveUniqueIngredientePath(ref.path(), ref.nome());
            return ingredienteRepository.save(new Ingrediente(ref.nome().trim(), safeImg, path));
        }
        throw new IllegalArgumentException("Ingrediente inválido en la receta.");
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
            throw new IllegalArgumentException("URL de imagen no permitida por seguridad.");
        }
        if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
            return trimmed;
        }
        if (lower.startsWith("https://") || lower.startsWith("http://localhost:") || lower.startsWith("http://127.0.0.1:")) {
            return trimmed;
        }
        if (lower.startsWith("data:image/png;base64,")
                || lower.startsWith("data:image/jpeg;base64,")
                || lower.startsWith("data:image/jpg;base64,")
                || lower.startsWith("data:image/webp;base64,")
                || lower.startsWith("data:image/gif;base64,")) {
            return trimmed;
        }
        throw new IllegalArgumentException("Esquema de URL de imagen no permitido.");
    }

    private String resolveUniqueReceitaPath(String providedPath, String name) {
        if (providedPath != null && providedPath.startsWith("/receita/") && !receitaRepository.existsByPath(providedPath)) {
            return providedPath;
        }
        String slug = toSlug(name);
        String candidate;
        do {
            candidate = "/receita/" + slug + ThreadLocalRandom.current().nextInt(100000, 999999);
        } while (receitaRepository.existsByPath(candidate));
        return candidate;
    }

    private String resolveUniqueIngredientePath(String providedPath, String name) {
        if (providedPath != null && providedPath.startsWith("/ingrediente/") && !ingredienteRepository.existsByPath(providedPath)) {
            return providedPath;
        }
        String slug = toSlug(name);
        String candidate;
        do {
            candidate = "/ingrediente/" + slug + ThreadLocalRandom.current().nextInt(100000, 999999);
        } while (ingredienteRepository.existsByPath(candidate));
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
