package br.com.arkham.model;

import jakarta.persistence.*;

@Entity
@Table(name = "prisioneiro")
public class Prisioneiro {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nomeReal;
    private String vulgo;
    private String foto;

    private Integer idade;
    private String altura;
    private String peso;

    private String origem;
    private String cela;

    @Column(columnDefinition = "TEXT")
    private String historia;

    @Enumerated(EnumType.STRING)
    private NivelPericulosidade nivelPericulosidade;

    @Enumerated(EnumType.STRING)
    private StatusPrisioneiro status;

    private Integer inteligencia;
    private Integer agressividade;
    private Integer manipulacao;
    private Integer narcisismo;
    private Integer obsessao;

    public Prisioneiro() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNomeReal() {
        return nomeReal;
    }

    public void setNomeReal(String nomeReal) {
        this.nomeReal = nomeReal;
    }

    public String getVulgo() {
        return vulgo;
    }

    public void setVulgo(String vulgo) {
        this.vulgo = vulgo;
    }

    public String getFoto() {
        return foto;
    }

    public void setFoto(String foto) {
        this.foto = foto;
    }

    public Integer getIdade() {
        return idade;
    }

    public void setIdade(Integer idade) {
        this.idade = idade;
    }

    public String getAltura() {
        return altura;
    }

    public void setAltura(String altura) {
        this.altura = altura;
    }

    public String getPeso() {
        return peso;
    }

    public void setPeso(String peso) {
        this.peso = peso;
    }

    public String getOrigem() {
        return origem;
    }

    public void setOrigem(String origem) {
        this.origem = origem;
    }

    public String getCela() {
        return cela;
    }

    public void setCela(String cela) {
        this.cela = cela;
    }

    public String getHistoria() {
        return historia;
    }

    public void setHistoria(String historia) {
        this.historia = historia;
    }

    public NivelPericulosidade getNivelPericulosidade() {
        return nivelPericulosidade;
    }

    public void setNivelPericulosidade(NivelPericulosidade nivelPericulosidade) {
        this.nivelPericulosidade = nivelPericulosidade;
    }

    public StatusPrisioneiro getStatus() {
        return status;
    }

    public void setStatus(StatusPrisioneiro status) {
        this.status = status;
    }

    public Integer getInteligencia() {
        return inteligencia;
    }

    public void setInteligencia(Integer inteligencia) {
        this.inteligencia = inteligencia;
    }

    public Integer getAgressividade() {
        return agressividade;
    }

    public void setAgressividade(Integer agressividade) {
        this.agressividade = agressividade;
    }

    public Integer getManipulacao() {
        return manipulacao;
    }

    public void setManipulacao(Integer manipulacao) {
        this.manipulacao = manipulacao;
    }

    public Integer getNarcisismo() {
        return narcisismo;
    }

    public void setNarcisismo(Integer narcisismo) {
        this.narcisismo = narcisismo;
    }

    public Integer getObsessao() {
        return obsessao;
    }

    public void setObsessao(Integer obsessao) {
        this.obsessao = obsessao;
    }
}