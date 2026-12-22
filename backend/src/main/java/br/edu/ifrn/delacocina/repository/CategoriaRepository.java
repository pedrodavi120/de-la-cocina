package br.edu.ifrn.delacocina.repository;

import br.edu.ifrn.delacocina.model.Categoria;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {
    Optional<Categoria> findByPath(String path);
    Optional<Categoria> findByTituloIgnoreCase(String titulo);
}
