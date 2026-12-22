package br.edu.ifrn.delacocina.dto;

import br.edu.ifrn.delacocina.model.Receita;

import java.util.List;

public record ReceitaDTO(
        Long id,
        String nome,
        CategoriaDTO categoria,
        String descricao,
        List<ReceitaIngredienteDTO> ingredientes,
        List<String> imagensURL,
        String tempoDePreparacao,
        List<String> passos,
        String path,
        List<String> substituicoes,
        List<String> conselhos,
        String visaoGeral,
        Integer porcoes,
        String videoId
) {
    public static ReceitaDTO fromEntity(Receita r) {
        return new ReceitaDTO(
                r.getId(),
                r.getNome(),
                CategoriaDTO.fromEntity(r.getCategoria()),
                r.getDescricao(),
                r.getIngredientes().stream().map(ReceitaIngredienteDTO::fromEntity).toList(),
                List.copyOf(r.getImagensURL()),
                r.getTempoDePreparacao(),
                List.copyOf(r.getPassos()),
                r.getPath(),
                List.copyOf(r.getSubstituicoes()),
                List.copyOf(r.getConselhos()),
                r.getVisaoGeral() == null ? "" : r.getVisaoGeral(),
                r.getPorcoes(),
                r.getVideoId() == null ? "" : r.getVideoId()
        );
    }
}
