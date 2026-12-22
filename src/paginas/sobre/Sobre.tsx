import React, { useState } from "react";
import imagem from "../../assets/notebook.webp";
import styles from "./sobre.module.css";
import { ChefHat, Send, CheckCircle2 } from "lucide-react";
import { sendContactMessage } from "../../lib/api";
import { useLanguage } from "../../context/LanguageContext";

export default function Sobre() {
  const { t } = useLanguage();
  const [enviado, setEnviado] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [erroEnvio, setErroEnvio] = useState("");
  const [formData, setFormData] = useState({
    nome: "",
    apelido: "",
    email: "",
    mensagem: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome.trim() || !formData.email.trim() || !formData.mensagem.trim()) {
      setErroEnvio("Por favor completa los campos obligatorios.");
      return;
    }

    setErroEnvio("");
    setEnviando(true);
    try {
      const result = await sendContactMessage({
        nome: formData.nome.trim(),
        apelido: formData.apelido.trim(),
        email: formData.email.trim(),
        mensagem: formData.mensagem.trim(),
      });

      if (!result.ok) {
        setErroEnvio(result.error || "No se pudo enviar el mensaje.");
        return;
      }

      setEnviado(true);
      setTimeout(() => {
        setEnviado(false);
        setFormData({ nome: "", apelido: "", email: "", mensagem: "" });
      }, 4000);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className={styles.pagina}>
      <div className={styles.secaoUm}>
        <div className={styles.textoSecaoUm}>
          <span className={styles.badge_sobre}>
            <ChefHat size={14} />
            {t('about.tag')}
          </span>
          <h1 className={styles.titulo_sobre}>{t('about.title')}</h1>
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p className={styles.destaque_p}>{t('about.highlight')}</p>

          {/* Card Institucional Minimalista — IFRN */}
          <div className={styles.card_academico}>
            <div className={styles.academico_header}>
              <div className={styles.academico_logo_wrap}>
                <img
                  src="/imagens/ifrn-mark.svg"
                  alt="Logo IFRN"
                  className={styles.academico_logo}
                />
              </div>
              <div>
                <h3 className={styles.academico_titulo}>{t('about.ifrn.title')}</h3>
                <p className={styles.academico_sub}>{t('about.ifrn.sub')}</p>
              </div>
            </div>

            <div className={styles.academico_meta}>
              <div className={styles.meta_item}>
                <span className={styles.meta_label}>{t('about.ifrn.originLabel')}</span>
                <span className={styles.meta_value}>{t('about.ifrn.originValue')}</span>
              </div>
              <div className={styles.meta_item}>
                <span className={styles.meta_label}>{t('about.ifrn.authorsLabel')}</span>
                <span className={styles.meta_value}>Jose Vine &amp; João Victor</span>
              </div>
              <div className={`${styles.meta_item} ${styles.meta_item_full}`}>
                <span className={styles.meta_label}>{t('about.ifrn.evolutionLabel')}</span>
                <span className={styles.meta_value}>{t('about.ifrn.evolutionValue')}</span>
              </div>
            </div>

            <div className={styles.stack_line}>
              Java 17 · Spring Boot 3 · React 18 · TypeScript · JPA · H2 / PostgreSQL · OpenAPI · Docker
            </div>
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <h2 className={styles.titulo_contato}>{t('about.contact.title')}</h2>
          <p className={styles.sub_contato}>{t('about.contact.sub')}</p>

          {enviado ? (
            <div className={styles.mensagem_sucesso}>
              <CheckCircle2 size={32} style={{ margin: "0 auto 8px auto", display: "block" }} />
              <strong>{t('about.contact.successTitle')}</strong>
              <p>{t('about.contact.successDesc')}</p>
            </div>
          ) : (
            <>
              <div className={styles.campos_de_nome}>
                <div className={styles.campo_grupo}>
                  <label htmlFor="campo-nome">{t('about.contact.firstName')}</label>
                  <input
                    type="text"
                    id="campo-nome"
                    placeholder="Ana"
                    required
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                  />
                </div>
                <div className={styles.campo_grupo}>
                  <label htmlFor="campo-apelido">{t('about.contact.lastName')}</label>
                  <input
                    type="text"
                    id="campo-apelido"
                    placeholder="Ramírez"
                    value={formData.apelido}
                    onChange={(e) => setFormData({ ...formData, apelido: e.target.value })}
                  />
                </div>
              </div>

              <div className={styles.campo_grupo}>
                <label htmlFor="campo-email">{t('about.contact.email')}</label>
                <input
                  type="email"
                  id="campo-email"
                  placeholder="email@delacocina.net"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className={styles.campo_grupo}>
                <label htmlFor="campo-mensagem">{t('about.contact.message')}</label>
                <textarea
                  className={styles.textarea}
                  rows={6}
                  id="campo-mensagem"
                  placeholder={t('about.contact.messagePlaceholder')}
                  required
                  value={formData.mensagem}
                  onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                />
              </div>

              {erroEnvio && (
                <p role="alert" className={styles.erro_envio}>
                  {erroEnvio}
                </p>
              )}

              <button type="submit" disabled={enviando} id={styles.botao} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <Send size={18} />
                <span>{enviando ? t('about.contact.sending') : t('about.contact.send')}</span>
              </button>
            </>
          )}
        </form>
      </div>

      <div className={styles.secaoDois}>
        <img src={imagem} alt="Mesa de trabajo y recetas" />
      </div>
    </div>
  );
}
