package br.edu.ifrn.delacocina.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;

import java.util.List;

public record ReceitaRequestDTO(
        @NotBlank(message = "El nombre de la receta es obligatorio")
        @Size(max = 180)
        String nome,

        @NotNull(message = "La categoría es obligatoria")
        @Valid
        CategoriaRefDTO categoria,

        @NotBlank(message = "La descripción es obligatoria")
        @Size(max = 2000)
        String descricao,

        @Valid
        List<ReceitaIngredienteRefDTO> ingredientes,

        List<@Size(max = 1024) String> imagensURL,

        @NotBlank(message = "El tiempo de preparación es obligatorio")
        @Pattern(regexp = "^\\d{2}:\\d{2}:\\d{2}$", message = "Use el formato HH:mm:ss")
        String tempoDePreparacao,

        List<@NotBlank @Size(max = 2000) String> passos,

        @Size(max = 220)
        @Pattern(regexp = "^(/receita/[a-z0-9_]+)?$", message = "Formato de path de receta inválido")
        String path,

        List<@Size(max = 1000) String> substituicoes,

        List<@Size(max = 1000) String> conselhos,

        @Size(max = 4000)
        String visaoGeral,

        @NotNull(message = "El número de porciones es obligatorio")
        @Min(value = 1, message = "Debe tener al menos 1 porción")
        @Max(value = 500, message = "Máximo 500 porciones")
        Integer porcoes,

        @Pattern(regexp = "^([a-zA-Z0-9_-]{11})?$", message = "videoId de YouTube inválido")
        String videoId
) {
    public record CategoriaRefDTO(
            @Size(max = 120) String titulo,
            @Size(max = 200) String path
    ) {}

    public record IngredienteRefDTO(
            @Positive Long id,
            @Size(max = 150) String nome,
            @Size(max = 1024) String imagemURL,
            @Size(max = 220) @Pattern(regexp = "^(/ingrediente/[a-z0-9_]+)?$", message = "Formato de path de ingrediente inválido") String path
    ) {}

    public record ReceitaIngredienteRefDTO(
            @NotNull @Valid IngredienteRefDTO ingrediente,
            @NotNull @DecimalMin(value = "0.01", message = "Cantidad debe ser positiva") Double quantidade,
            @NotBlank @Size(max = 60) String medicao
    ) {}
}
