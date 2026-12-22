package br.edu.ifrn.delacocina.repository;

import br.edu.ifrn.delacocina.model.Receita;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ReceitaRepository extends JpaRepository<Receita, Long> {
    Optional<Receita> findByPath(String path);
    boolean existsByPath(String path);

    @Query("SELECT DISTINCT r FROM Receita r LEFT JOIN r.categoria c " +
           "WHERE (:q IS NULL OR LOWER(r.nome) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(r.descricao) LIKE LOWER(CONCAT('%', :q, '%')) " +
           "OR LOWER(c.titulo) LIKE LOWER(CONCAT('%', :q, '%'))) " +
           "AND (:categoriaPath IS NULL OR c.path = :categoriaPath)")
    List<Receita> search(@Param("q") String q, @Param("categoriaPath") String categoriaPath);

    @Query(
            value = "SELECT DISTINCT r FROM Receita r LEFT JOIN r.categoria c " +
                    "WHERE (:q IS NULL OR LOWER(r.nome) LIKE LOWER(CONCAT('%', :q, '%')) " +
                    "OR LOWER(r.descricao) LIKE LOWER(CONCAT('%', :q, '%')) " +
                    "OR LOWER(c.titulo) LIKE LOWER(CONCAT('%', :q, '%'))) " +
                    "AND (:categoriaPath IS NULL OR c.path = :categoriaPath)",
            countQuery = "SELECT COUNT(DISTINCT r.id) FROM Receita r LEFT JOIN r.categoria c " +
                    "WHERE (:q IS NULL OR LOWER(r.nome) LIKE LOWER(CONCAT('%', :q, '%')) " +
                    "OR LOWER(r.descricao) LIKE LOWER(CONCAT('%', :q, '%')) " +
                    "OR LOWER(c.titulo) LIKE LOWER(CONCAT('%', :q, '%'))) " +
                    "AND (:categoriaPath IS NULL OR c.path = :categoriaPath)"
    )
    Page<Receita> searchPaged(@Param("q") String q, @Param("categoriaPath") String categoriaPath, Pageable pageable);

    @Modifying
    @Query("DELETE FROM ReceitaIngrediente ri WHERE ri.ingrediente.id = :ingredienteId")
    void removeIngredienteFromAllReceitas(@Param("ingredienteId") Long ingredienteId);
}
