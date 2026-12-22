package br.edu.ifrn.delacocina.model;

import jakarta.persistence.*;

@Entity
@Table(name = "ingredientes")
public class Ingrediente {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String nome;

    @Column(name = "imagem_url", nullable = false, length = 1024)
    private String imagemURL;

    @Column(nullable = false, unique = true, length = 220)
    private String path;

    public Ingrediente() {}

    public Ingrediente(String nome, String imagemURL, String path) {
        this.nome = nome;
        this.imagemURL = imagemURL;
        this.path = path;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public String getImagemURL() { return imagemURL; }
    public void setImagemURL(String imagemURL) { this.imagemURL = imagemURL; }

    public String getPath() { return path; }
    public void setPath(String path) { this.path = path; }
}
