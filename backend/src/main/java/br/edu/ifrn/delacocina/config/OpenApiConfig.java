package br.edu.ifrn.delacocina.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI deLaCocinaOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("De La Cocina API")
                        .version("1.0.0")
                        .description("API REST Full Stack para difusión y gestión de la gastronomía tradicional argentina. Proyecto académico del IFRN evolucionado para portafolio (autores originales: Jose Vine y João Victor).")
                        .contact(new Contact().name("De La Cocina — IFRN"))
                        .license(new License().name("MIT").url("https://opensource.org/licenses/MIT")));
    }
}
