package br.edu.ifrn.delacocina.dto;

import java.util.List;

public record BootstrapDTO(
        List<CategoriaDTO> categorias,
        List<ReceitaDTO> receitas,
        List<IngredienteDTO> ingredientes
) {}
