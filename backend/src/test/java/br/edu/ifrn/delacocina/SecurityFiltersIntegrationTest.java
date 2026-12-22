package br.edu.ifrn.delacocina;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@TestPropertySource(properties = {
        "app.security.write-api-key=test-secret-key-123",
        "app.security.rate-limit-per-minute=3"
})
class SecurityFiltersIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void readEndpointsRemainPublicWhenWriteApiKeyEnabled() throws Exception {
        mockMvc.perform(get("/api/v1/bootstrap"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.categorias.length()").value(9));
    }

    @Test
    void writeEndpointsRequireValidApiKeyAndRateLimitApplies() throws Exception {
        String body = """
                { "nome": "Pimentón Ahumado", "imagemURL": "/imagens/ingredientes/cebolla.webp" }
                """;

        // 1st write: missing API key -> 401
        mockMvc.perform(post("/api/v1/ingredientes")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401));

        // 2nd write: wrong API key -> 401
        mockMvc.perform(post("/api/v1/ingredientes")
                        .header("X-API-Key", "wrong-key")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isUnauthorized());

        // 3rd write: valid API key -> 201
        mockMvc.perform(post("/api/v1/ingredientes")
                        .header("X-API-Key", "test-secret-key-123")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.nome").value("Pimentón Ahumado"));

        // 4th write within same minute -> 429 Too Many Requests
        mockMvc.perform(post("/api/v1/ingredientes")
                        .header("X-API-Key", "test-secret-key-123")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isTooManyRequests())
                .andExpect(header().exists("Retry-After"))
                .andExpect(jsonPath("$.status").value(429));
    }
}
