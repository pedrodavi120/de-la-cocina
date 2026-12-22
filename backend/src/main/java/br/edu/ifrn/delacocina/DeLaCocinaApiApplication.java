package br.edu.ifrn.delacocina;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cache.annotation.EnableCaching;

@SpringBootApplication
@EnableCaching
public class DeLaCocinaApiApplication {

    public static void main(String[] args) {
        SpringApplication.run(DeLaCocinaApiApplication.class, args);
    }
}
