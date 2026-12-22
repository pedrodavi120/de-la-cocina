package br.edu.ifrn.delacocina;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

import java.nio.charset.StandardCharsets;

import static org.hamcrest.Matchers.containsString;
import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class UploadAndContatoIntegrationTest {

    // Minimal valid 1x1 PNG bytes
    private static final byte[] VALID_PNG = new byte[]{
            (byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A,
            0x00, 0x00, 0x00, 0x0D, 0x49, 0x48, 0x44, 0x52,
            0x00, 0x00, 0x00, 0x01, 0x00, 0x00, 0x00, 0x01,
            0x08, 0x06, 0x00, 0x00, 0x00, 0x1F, 0x15, (byte) 0xC4,
            (byte) 0x89, 0x00, 0x00, 0x00, 0x0A, 0x49, 0x44, 0x41,
            0x54, 0x78, (byte) 0x9C, 0x63, 0x00, 0x01, 0x00, 0x00,
            0x05, 0x00, 0x01, 0x0D, 0x0A, 0x2D, (byte) 0xB4, 0x00,
            0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44, (byte) 0xAE,
            0x42, 0x60, (byte) 0x82
    };

    @Autowired
    private MockMvc mockMvc;

    @Test
    void uploadValidPngSucceedsAndReturnsUuidUrl() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "images",
                "empanada.png",
                "image/png",
                VALID_PNG
        );

        mockMvc.perform(multipart("/api/v1/uploads").file(file))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.files", hasSize(1)))
                .andExpect(jsonPath("$.files[0].url", containsString("/uploads/")))
                .andExpect(jsonPath("$.files[0].url", containsString(".png")));
    }

    @Test
    void uploadSvgIsRejectedToPreventStoredXss() throws Exception {
        MockMultipartFile svg = new MockMultipartFile(
                "images",
                "xss.svg",
                "image/svg+xml",
                "<svg xmlns='http://www.w3.org/2000/svg'><script>alert(1)</script></svg>".getBytes(StandardCharsets.UTF_8)
        );

        mockMvc.perform(multipart("/api/v1/uploads").file(svg))
                .andExpect(status().isBadRequest());
    }

    @Test
    void uploadPathTraversalFilenameIsRejected() throws Exception {
        MockMultipartFile traversal = new MockMultipartFile(
                "images",
                "../../evil.png",
                "image/png",
                VALID_PNG
        );

        mockMvc.perform(multipart("/api/v1/uploads").file(traversal))
                .andExpect(status().isBadRequest());
    }

    @Test
    void uploadMimeExtensionMismatchIsRejected() throws Exception {
        MockMultipartFile mismatched = new MockMultipartFile(
                "images",
                "fake.jpg",
                "image/png",
                VALID_PNG
        );

        mockMvc.perform(multipart("/api/v1/uploads").file(mismatched))
                .andExpect(status().isBadRequest());
    }

    @Test
    void contatoValidAndInvalidRequests() throws Exception {
        String valid = """
                {
                  "nome": "Lucía",
                  "apelido": "Gómez",
                  "email": "lucia@example.com",
                  "mensagem": "Excelente recopilación de recetas argentinas."
                }
                """;

        mockMvc.perform(post("/api/v1/contato")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(valid))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").isNumber());

        String invalid = """
                {
                  "nome": "",
                  "email": "not-an-email",
                  "mensagem": ""
                }
                """;

        mockMvc.perform(post("/api/v1/contato")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalid))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.errors.nome").exists())
                .andExpect(jsonPath("$.errors.email").exists())
                .andExpect(jsonPath("$.errors.mensagem").exists());
    }
}
