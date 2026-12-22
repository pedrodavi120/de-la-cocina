package br.edu.ifrn.delacocina;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class CatalogoIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void bootstrapReturnsSeedCountsAndSecurityHeaders() throws Exception {
        mockMvc.perform(get("/api/v1/bootstrap"))
                .andExpect(status().isOk())
                .andExpect(header().string("X-Content-Type-Options", "nosniff"))
                .andExpect(header().string("X-Frame-Options", "DENY"))
                .andExpect(header().string("Referrer-Policy", "strict-origin-when-cross-origin"))
                .andExpect(jsonPath("$.categorias", hasSize(9)))
                .andExpect(jsonPath("$.ingredientes", hasSize(34)))
                .andExpect(jsonPath("$.receitas", hasSize(7)));
    }

    @Test
    void crudReceitaLifecycleWorksAndReturnsNotFoundAfterDelete() throws Exception {
        String createBody = """
                {
                  "nome": "Choripán de Prueba",
                  "categoria": { "titulo": "Carnes", "path": "/receitas/carnes" },
                  "descricao": "Clásico choripán argentino con chimichurri.",
                  "ingredientes": [
                    {
                      "ingrediente": { "nome": "Chorizo" },
                      "quantidade": 2,
                      "medicao": "unidad"
                    }
                  ],
                  "imagensURL": ["/imagens/receitas/parrila.webp"],
                  "tempoDePreparacao": "00:20:00",
                  "passos": ["Asar el chorizo", "Servir en pan francés"],
                  "substituicoes": ["Usar pan integral"],
                  "conselhos": ["Acompañar con chimichurri"],
                  "visaoGeral": "Icono de la comida callejera argentina.",
                  "porcoes": 2,
                  "videoId": "ldw_YCjtMfo"
                }
                """;

        MvcResult createResult = mockMvc.perform(post("/api/v1/receitas")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createBody))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.nome").value("Choripán de Prueba"))
                .andExpect(jsonPath("$.path", startsWith("/receita/")))
                .andReturn();

        JsonNode created = objectMapper.readTree(createResult.getResponse().getContentAsString());
        long id = created.get("id").asLong();

        mockMvc.perform(get("/api/v1/receitas").param("q", "Choripán"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[*].id", hasItem((int) id)));

        String updateBody = createBody.replace("Choripán de Prueba", "Choripán Criollo Actualizado");
        mockMvc.perform(put("/api/v1/receitas/{id}", id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(updateBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nome").value("Choripán Criollo Actualizado"));

        mockMvc.perform(delete("/api/v1/receitas/{id}", id))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/v1/receitas/{id}", id))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.title").value("Recurso no encontrado"));
    }

    @Test
    void crudIngredienteLifecycleWorks() throws Exception {
        String createBody = """
                {
                  "nome": "Yerba Mate Test",
                  "imagemURL": "/imagens/ingredientes/cebolla.webp"
                }
                """;

        MvcResult createResult = mockMvc.perform(post("/api/v1/ingredientes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(createBody))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.nome").value("Yerba Mate Test"))
                .andReturn();

        long id = objectMapper.readTree(createResult.getResponse().getContentAsString()).get("id").asLong();

        mockMvc.perform(put("/api/v1/ingredientes/{id}", id)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                { "nome": "Yerba Mate Orgánica", "imagemURL": "/imagens/ingredientes/cebolla.webp" }
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.nome").value("Yerba Mate Orgánica"));

        mockMvc.perform(delete("/api/v1/ingredientes/{id}", id))
                .andExpect(status().isNoContent());

        mockMvc.perform(get("/api/v1/ingredientes/{id}", id))
                .andExpect(status().isNotFound());
    }

    @Test
    void rejectsDangerousImageUrl() throws Exception {
        String badImageBody = """
                {
                  "nome": "Receta Imagen Inválida",
                  "categoria": { "titulo": "Carnes", "path": "/receitas/carnes" },
                  "descricao": "Desc",
                  "imagensURL": ["javascript:alert(1)"],
                  "tempoDePreparacao": "00:10:00",
                  "porcoes": 1,
                  "videoId": "ldw_YCjtMfo"
                }
                """;

        mockMvc.perform(post("/api/v1/receitas")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(badImageBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.detail", containsString("imagen")));
    }

    @Test
    void pagedReceitasEndpointReturnsMetadata() throws Exception {
        mockMvc.perform(get("/api/v1/receitas/paged")
                        .param("page", "0")
                        .param("size", "3"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(3)))
                .andExpect(jsonPath("$.page").value(0))
                .andExpect(jsonPath("$.size").value(3))
                .andExpect(jsonPath("$.totalElements").value(7))
                .andExpect(jsonPath("$.totalPages").value(3))
                .andExpect(jsonPath("$.first").value(true))
                .andExpect(jsonPath("$.last").value(false));
    }

    @Test
    void rejectsInvalidVideoId() throws Exception {
        String badVideoBody = """
                {
                  "nome": "Receta Video Inválido",
                  "categoria": { "titulo": "Carnes", "path": "/receitas/carnes" },
                  "descricao": "Desc",
                  "imagensURL": ["/imagens/receitas/parrila.webp"],
                  "tempoDePreparacao": "00:10:00",
                  "porcoes": 1,
                  "videoId": "not-valid-video-id!"
                }
                """;

        mockMvc.perform(post("/api/v1/receitas")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(badVideoBody))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.videoId").exists());
    }
}
