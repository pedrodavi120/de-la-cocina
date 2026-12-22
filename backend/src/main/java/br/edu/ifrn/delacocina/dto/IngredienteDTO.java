package br.edu.ifrn.delacocina.dto;

import br.edu.ifrn.delacocina.model.Ingrediente;

public record IngredienteDTO(
        Long id,
        String nome,
        String imagemURL,
        String path
) {
    public static IngredienteDTO fromEntity(Ingrediente i) {
        return new IngredienteDTO(i.getId(), i.getNome(), i.getImagemURL(), i.getPath());
    }
}
