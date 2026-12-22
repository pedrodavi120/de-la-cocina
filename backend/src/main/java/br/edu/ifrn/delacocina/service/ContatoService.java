package br.edu.ifrn.delacocina.service;

import br.edu.ifrn.delacocina.dto.ContatoRequestDTO;
import br.edu.ifrn.delacocina.dto.ContatoRequestDTO.ContatoResponseDTO;
import br.edu.ifrn.delacocina.model.ContatoMensagem;
import br.edu.ifrn.delacocina.repository.ContatoMensagemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ContatoService {

    private final ContatoMensagemRepository repository;

    public ContatoService(ContatoMensagemRepository repository) {
        this.repository = repository;
    }

    @Transactional
    public ContatoResponseDTO salvarMensagem(ContatoRequestDTO request) {
        ContatoMensagem entity = new ContatoMensagem(
                request.nome().trim(),
                request.apelido() == null ? "" : request.apelido().trim(),
                request.email().trim(),
                request.mensagem().trim()
        );
        ContatoMensagem saved = repository.save(entity);
        return new ContatoResponseDTO(
                saved.getId(),
                "¡Mensaje enviado con éxito!",
                saved.getCriadoEm()
        );
    }
}
