package br.edu.ifrn.delacocina.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "contato_mensagens")
public class ContatoMensagem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 120)
    private String nome;

    @Column(length = 120)
    private String apelido;

    @Column(nullable = false, length = 180)
    private String email;

    @Column(nullable = false, length = 3000)
    private String mensagem;

    @Column(name = "criado_em", nullable = false)
    private Instant criadoEm = Instant.now();

    public ContatoMensagem() {}

    public ContatoMensagem(String nome, String apelido, String email, String mensagem) {
        this.nome = nome;
        this.apelido = apelido;
        this.email = email;
        this.mensagem = mensagem;
        this.criadoEm = Instant.now();
    }

    public Long getId() { return id; }
    public String getNome() { return nome; }
    public String getApelido() { return apelido; }
    public String getEmail() { return email; }
    public String getMensagem() { return mensagem; }
    public Instant getCriadoEm() { return criadoEm; }
}
