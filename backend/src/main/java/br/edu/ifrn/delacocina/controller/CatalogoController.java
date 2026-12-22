package br.edu.ifrn.delacocina.controller;

import br.edu.ifrn.delacocina.dto.*;
import br.edu.ifrn.delacocina.service.CatalogoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1")
@Tag(name = "Catálogo", description = "Categorías, recetas e ingredientes")
public class CatalogoController {

    private final CatalogoService catalogoService;

    public CatalogoController(CatalogoService catalogoService) {
        this.catalogoService = catalogoService;
    }

    @GetMapping("/bootstrap")
    @Operation(summary = "Carga inicial completa de categorías, recetas e ingredientes")
    public BootstrapDTO bootstrap() {
        return catalogoService.getBootstrap();
    }

    @GetMapping("/categorias")
    @Operation(summary = "Lista todas las categorías gastronómicas")
    public List<CategoriaDTO> listCategorias() {
        return catalogoService.listCategorias();
    }

    @GetMapping("/receitas")
    @Operation(summary = "Lista recetas con filtro opcional por texto o categoría")
    public List<ReceitaDTO> listReceitas(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String categoriaPath
    ) {
        return catalogoService.listReceitas(q, categoriaPath);
    }

    @GetMapping("/receitas/paged")
    @Operation(summary = "Lista recetas paginadas con filtro opcional por texto o categoría")
    public PageResponseDTO<ReceitaDTO> listReceitasPaged(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) String categoriaPath,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size
    ) {
        return catalogoService.listReceitasPaged(q, categoriaPath, page, size);
    }

    @GetMapping("/receitas/{id}")
    @Operation(summary = "Obtiene una receta por ID")
    public ReceitaDTO getReceita(@PathVariable Long id) {
        return catalogoService.getReceitaById(id);
    }

    @GetMapping("/receitas/by-path")
    @Operation(summary = "Obtiene una receta por su path amigable")
    public ReceitaDTO getReceitaByPath(@RequestParam String path) {
        return catalogoService.getReceitaByPath(path);
    }

    @PostMapping("/receitas")
    @Operation(summary = "Crea una nueva receta")
    public ResponseEntity<ReceitaDTO> createReceita(@Valid @RequestBody ReceitaRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(catalogoService.createReceita(request));
    }

    @PutMapping("/receitas/{id}")
    @Operation(summary = "Actualiza una receta existente")
    public ReceitaDTO updateReceita(@PathVariable Long id, @Valid @RequestBody ReceitaRequestDTO request) {
        return catalogoService.updateReceita(id, request);
    }

    @DeleteMapping("/receitas/{id}")
    @Operation(summary = "Elimina una receta por ID")
    public ResponseEntity<Void> deleteReceita(@PathVariable Long id) {
        catalogoService.deleteReceita(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/ingredientes")
    @Operation(summary = "Lista todos los ingredientes")
    public List<IngredienteDTO> listIngredientes() {
        return catalogoService.listIngredientes();
    }

    @GetMapping("/ingredientes/{id}")
    @Operation(summary = "Obtiene un ingrediente por ID")
    public IngredienteDTO getIngrediente(@PathVariable Long id) {
        return catalogoService.getIngredienteById(id);
    }

    @GetMapping("/ingredientes/by-path")
    @Operation(summary = "Obtiene un ingrediente por su path amigable")
    public IngredienteDTO getIngredienteByPath(@RequestParam String path) {
        return catalogoService.getIngredienteByPath(path);
    }

    @PostMapping("/ingredientes")
    @Operation(summary = "Crea un nuevo ingrediente")
    public ResponseEntity<IngredienteDTO> createIngrediente(@Valid @RequestBody IngredienteRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(catalogoService.createIngrediente(request));
    }

    @PutMapping("/ingredientes/{id}")
    @Operation(summary = "Actualiza un ingrediente existente")
    public IngredienteDTO updateIngrediente(@PathVariable Long id, @Valid @RequestBody IngredienteRequestDTO request) {
        return catalogoService.updateIngrediente(id, request);
    }

    @DeleteMapping("/ingredientes/{id}")
    @Operation(summary = "Elimina un ingrediente y desvincula referencias en recetas")
    public ResponseEntity<Void> deleteIngrediente(@PathVariable Long id) {
        catalogoService.deleteIngrediente(id);
        return ResponseEntity.noContent().build();
    }
}
