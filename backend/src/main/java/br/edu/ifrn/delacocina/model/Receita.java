package br.edu.ifrn.delacocina.model;

import jakarta.persistence.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "receitas")
public class Receita {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 180)
    private String nome;

    @ManyToOne(fetch = FetchType.EAGER, optional = false)
    @JoinColumn(name = "categoria_id", nullable = false)
    private Categoria categoria;

    @Column(nullable = false, length = 2000)
    private String descricao;

    @OneToMany(mappedBy = "receita", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    @OrderColumn(name = "ordem")
    private List<ReceitaIngrediente> ingredientes = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "receita_imagens", joinColumns = @JoinColumn(name = "receita_id"))
    @Column(name = "url", length = 1024)
    @OrderColumn(name = "ordem")
    private List<String> imagensURL = new ArrayList<>();

    @Column(name = "tempo_de_preparacao", nullable = false, length = 20)
    private String tempoDePreparacao;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "receita_passos", joinColumns = @JoinColumn(name = "receita_id"))
    @Column(name = "passo", length = 2000)
    @OrderColumn(name = "ordem")
    private List<String> passos = new ArrayList<>();

    @Column(nullable = false, unique = true, length = 220)
    private String path;

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "receita_substituicoes", joinColumns = @JoinColumn(name = "receita_id"))
    @Column(name = "substituicao", length = 1000)
    @OrderColumn(name = "ordem")
    private List<String> substituicoes = new ArrayList<>();

    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "receita_conselhos", joinColumns = @JoinColumn(name = "receita_id"))
    @Column(name = "conselho", length = 1000)
    @OrderColumn(name = "ordem")
    private List<String> conselhos = new ArrayList<>();

    @Column(name = "visao_geral", length = 4000)
    private String visaoGeral;

    @Column(nullable = false)
    private Integer porcoes;

    @Column(name = "video_id", length = 20)
    private String videoId = "";

    public Receita() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNome() { return nome; }
    public void setNome(String nome) { this.nome = nome; }

    public Categoria getCategoria() { return categoria; }
    public void setCategoria(Categoria categoria) { this.categoria = categoria; }

    public String getDescricao() { return descricao; }
    public void setDescricao(String descricao) { this.descricao = descricao; }

    public List<ReceitaIngrediente> getIngredientes() { return ingredientes; }
    public void setIngredientes(List<ReceitaIngrediente> ingredientes) { this.ingredientes = ingredientes; }

    public List<String> getImagensURL() { return imagensURL; }
    public void setImagensURL(List<String> imagensURL) { this.imagensURL = imagensURL; }

    public String getTempoDePreparacao() { return tempoDePreparacao; }
    public void setTempoDePreparacao(String tempoDePreparacao) { this.tempoDePreparacao = tempoDePreparacao; }

    public List<String> getPassos() { return passos; }
    public void setPassos(List<String> passos) { this.passos = passos; }

    public String getPath() { return path; }
    public void setPath(String path) { this.path = path; }

    public List<String> getSubstituicoes() { return substituicoes; }
    public void setSubstituicoes(List<String> substituicoes) { this.substituicoes = substituicoes; }

    public List<String> getConselhos() { return conselhos; }
    public void setConselhos(List<String> conselhos) { this.conselhos = conselhos; }

    public String getVisaoGeral() { return visaoGeral; }
    public void setVisaoGeral(String visaoGeral) { this.visaoGeral = visaoGeral; }

    public Integer getPorcoes() { return porcoes; }
    public void setPorcoes(Integer porcoes) { this.porcoes = porcoes; }

    public String getVideoId() { return videoId; }
    public void setVideoId(String videoId) { this.videoId = videoId; }
}
