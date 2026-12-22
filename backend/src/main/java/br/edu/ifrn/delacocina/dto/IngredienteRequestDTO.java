package br.edu.ifrn.delacocina.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record IngredienteRequestDTO(
        @NotBlank(message = "El nombre del ingrediente es obligatorio")
        @Size(max = 150, message = "El nombre no puede superar 150 caracteres")
        String nome,

        @Size(max = 1024, message = "La URL de la imagen es demasiado larga")
        String imagemURL,

        @Size(max = 220, message = "El path es demasiado largo")
        String path
) {}
