package br.edu.ifrn.delacocina.dto;

import br.edu.ifrn.delacocina.model.ReceitaIngrediente;

public record ReceitaIngredienteDTO(
        IngredienteDTO ingrediente,
        Double quantidade,
        String medicao
) {
    public static ReceitaIngredienteDTO fromEntity(ReceitaIngrediente ri) {
        return new ReceitaIngredienteDTO(
                IngredienteDTO.fromEntity(ri.getIngrediente()),
                ri.getQuantidade(),
                ri.getMedicao()
        );
    }
}
