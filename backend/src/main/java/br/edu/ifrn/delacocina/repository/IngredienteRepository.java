package br.edu.ifrn.delacocina.repository;

import br.edu.ifrn.delacocina.model.Ingrediente;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface IngredienteRepository extends JpaRepository<Ingrediente, Long> {
    Optional<Ingrediente> findByPath(String path);
    Optional<Ingrediente> findByNomeIgnoreCase(String nome);
    boolean existsByPath(String path);
}
