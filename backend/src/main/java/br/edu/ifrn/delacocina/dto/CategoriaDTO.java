package br.edu.ifrn.delacocina.dto;

import br.edu.ifrn.delacocina.model.Categoria;

public record CategoriaDTO(
        String titulo,
        String imagemURL,
        String descricao,
        String path,
        String fullImagemURL
) {
    public static CategoriaDTO fromEntity(Categoria c) {
        return new CategoriaDTO(c.getTitulo(), c.getImagemURL(), c.getDescricao(), c.getPath(), c.getFullImagemURL());
    }
}
