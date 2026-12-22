package br.edu.ifrn.delacocina.controller;

import br.edu.ifrn.delacocina.dto.ContatoRequestDTO;
import br.edu.ifrn.delacocina.dto.ContatoRequestDTO.ContatoResponseDTO;
import br.edu.ifrn.delacocina.service.ContatoService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/contato")
@Tag(name = "Contacto", description = "Mensajes del formulario institucional")
public class ContatoController {

    private final ContatoService contatoService;

    public ContatoController(ContatoService contatoService) {
        this.contatoService = contatoService;
    }

    @PostMapping
    @Operation(summary = "Registra un mensaje de contacto")
    public ResponseEntity<ContatoResponseDTO> enviar(@Valid @RequestBody ContatoRequestDTO request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(contatoService.salvarMensagem(request));
    }
}
