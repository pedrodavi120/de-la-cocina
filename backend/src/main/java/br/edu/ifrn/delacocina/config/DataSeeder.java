package br.edu.ifrn.delacocina.config;

import br.edu.ifrn.delacocina.model.Categoria;
import br.edu.ifrn.delacocina.model.Ingrediente;
import br.edu.ifrn.delacocina.model.Receita;
import br.edu.ifrn.delacocina.model.ReceitaIngrediente;
import br.edu.ifrn.delacocina.repository.CategoriaRepository;
import br.edu.ifrn.delacocina.repository.IngredienteRepository;
import br.edu.ifrn.delacocina.repository.ReceitaRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.SmartInitializingSingleton;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.support.TransactionTemplate;

import java.io.InputStream;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
public class DataSeeder implements SmartInitializingSingleton {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    private final CategoriaRepository categoriaRepository;
    private final IngredienteRepository ingredienteRepository;
    private final ReceitaRepository receitaRepository;
    private final ObjectMapper objectMapper;
    private final TransactionTemplate transactionTemplate;

    public DataSeeder(
            CategoriaRepository categoriaRepository,
            IngredienteRepository ingredienteRepository,
            ReceitaRepository receitaRepository,
            ObjectMapper objectMapper,
            TransactionTemplate transactionTemplate
    ) {
        this.categoriaRepository = categoriaRepository;
        this.ingredienteRepository = ingredienteRepository;
        this.receitaRepository = receitaRepository;
        this.objectMapper = objectMapper;
        this.transactionTemplate = transactionTemplate;
    }

    @Override
    public void afterSingletonsInstantiated() {
        transactionTemplate.executeWithoutResult(status -> {
            try {
                seedIfEmpty();
            } catch (Exception e) {
                throw new IllegalStateException("Error ejecutando carga inicial desde seed-data.json", e);
            }
        });
    }

    private void seedIfEmpty() throws Exception {
        if (categoriaRepository.count() > 0) {
            return;
        }

        ClassPathResource resource = new ClassPathResource("seed-data.json");
        if (!resource.exists()) {
            log.warn("seed-data.json no encontrado; omitiendo carga inicial.");
            return;
        }

        JsonNode root;
        try (InputStream is = resource.getInputStream()) {
            root = objectMapper.readTree(is);
        }

        Map<String, Categoria> categoriasByPath = new HashMap<>();
        for (JsonNode catNode : root.path("categorias")) {
            Categoria c = new Categoria(
                    catNode.path("titulo").asText(),
                    catNode.path("imagemURL").asText(),
                    catNode.path("descricao").asText(),
                    catNode.path("path").asText(),
                    catNode.path("fullImagemURL").asText()
            );
            c = categoriaRepository.save(c);
            categoriasByPath.put(c.getPath(), c);
        }

        Map<String, Ingrediente> ingredientesByPath = new HashMap<>();
        for (JsonNode ingNode : root.path("ingredientes")) {
            Ingrediente ing = new Ingrediente(
                    ingNode.path("nome").asText(),
                    ingNode.path("imagemURL").asText(),
                    ingNode.path("path").asText()
            );
            ing = ingredienteRepository.save(ing);
            ingredientesByPath.put(ing.getPath(), ing);
        }

        for (JsonNode recNode : root.path("receitas")) {
            String catPath = recNode.path("categoria").path("path").asText();
            Categoria cat = categoriasByPath.get(catPath);
            if (cat == null) {
                continue;
            }

            Receita r = new Receita();
            r.setNome(recNode.path("nome").asText());
            r.setCategoria(cat);
            r.setDescricao(recNode.path("descricao").asText());
            r.setTempoDePreparacao(recNode.path("tempoDePreparacao").asText("00:30:00"));
            r.setPath(recNode.path("path").asText());
            r.setVisaoGeral(recNode.path("visaoGeral").asText(""));
            r.setPorcoes(recNode.path("porcoes").asInt(1));
            r.setVideoId(recNode.path("videoId").asText(""));

            r.setImagensURL(readStringList(recNode.path("imagensURL")));
            r.setPassos(readStringList(recNode.path("passos")));
            r.setSubstituicoes(readStringList(recNode.path("substituicoes")));
            r.setConselhos(readStringList(recNode.path("conselhos")));

            List<ReceitaIngrediente> rels = new ArrayList<>();
            for (JsonNode riNode : recNode.path("ingredientes")) {
                String ingPath = riNode.path("ingrediente").path("path").asText();
                Ingrediente ing = ingredientesByPath.get(ingPath);
                if (ing != null) {
                    rels.add(new ReceitaIngrediente(
                            r,
                            ing,
                            riNode.path("quantidade").asDouble(1.0),
                            riNode.path("medicao").asText("unidad")
                    ));
                }
            }
            r.setIngredientes(rels);
            receitaRepository.save(r);
        }

        log.info("Carga inicial completada: {} categorías, {} ingredientes, {} recetas.",
                categoriaRepository.count(), ingredienteRepository.count(), receitaRepository.count());
    }

    private List<String> readStringList(JsonNode arrayNode) {
        List<String> list = new ArrayList<>();
        if (arrayNode != null && arrayNode.isArray()) {
            for (JsonNode item : arrayNode) {
                String value = item.asText();
                if (value != null && !value.isBlank()) {
                    list.add(value);
                }
            }
        }
        return list;
    }
}
