package br.edu.ifrn.delacocina.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public record ContatoRequestDTO(
        @NotBlank(message = "El nombre es obligatorio")
        @Size(max = 120)
        String nome,

        @Size(max = 120)
        String apelido,

        @NotBlank(message = "El email es obligatorio")
        @Email(message = "Email inválido")
        @Size(max = 180)
        String email,

        @NotBlank(message = "El mensaje es obligatorio")
        @Size(max = 3000)
        String mensagem
) {
    public record ContatoResponseDTO(Long id, String message, Instant criadoEm) {}
}
