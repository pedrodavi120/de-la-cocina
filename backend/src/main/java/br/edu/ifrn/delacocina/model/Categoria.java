package br.edu.ifrn.delacocina.model;

import jakarta.persistence.*;

@Entity
@Table(name = "categorias")
public class Categoria {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String titulo;

    @Column(name = "imagem_url", nullable = false, length = 512)
    private String imagemURL;

    @Column(nullable = false, length = 1000)
    private String descricao;

    @Column(nullable = false, unique = true, length = 200)
    private String path;

    @Column(name = "full_imagem_url", nullable = false, length = 512)
    private String fullImagemURL;

    public Categoria() {}

    public Categoria(String titulo, String imagemURL, String descricao, String path, String fullImagemURL) {
        this.titulo = titulo;
        this.imagemURL = imagemURL;
        this.descricao = descricao;
        this.path = path;
        this.fullImagemURL = fullImagemURL;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitulo() { return titulo; }
    public void setTitulo(String titulo) { this.titulo = titulo; }

    public String getImagemURL() { return imagemURL; }
    public void setImagemURL(String imagemURL) { this.imagemURL = imagemURL; }

    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }

    public String getPath() { return path; }
    public void setPath(String path) { this.path = path; }

    public String getFullImagemURL() { return fullImagemURL; }
    public void setFullImagemURL(String fullImagemURL) { this.fullImagemURL = fullImagemURL; }
}
