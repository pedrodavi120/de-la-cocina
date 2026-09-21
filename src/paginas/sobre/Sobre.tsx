import React, { useState } from "react";
import imagem from "../../assets/notebook.jpg";
import styles from "./sobre.module.css";
import { ChefHat, Send, Sparkles, CheckCircle2 } from "lucide-react";

export default function Sobre() {
  const [enviado, setEnviado] = useState(false);
  const [formData, setFormData] = useState({
    nome: "",
    apelido: "",
    email: "",
    mensagem: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.nome || !formData.email || !formData.mensagem) {
      alert("Por favor completa los campos obligatorios.");
      return;
    }
    setEnviado(true);
    setTimeout(() => {
      setEnviado(false);
      setFormData({ nome: "", apelido: "", email: "", mensagem: "" });
    }, 4000);
  };

  return (
    <div className={styles.pagina}>
      <div className={styles.secaoUm}>
        <div className={styles.textoSecaoUm}>
          <span className={styles.badge_sobre}>
            <ChefHat size={14} />
            PROYECTO CULINARIO & ACADÉMICO
          </span>
          <h1 className={styles.titulo_sobre}>Sobre nosotros</h1>
          <p>
            Bienvenido a nuestro rincón culinario, donde la pasión por la cocina se encuentra con recetas fáciles, deliciosas y para todos los gustos.
            Aquí encontrarás platos y propuestas tradicionales argentinos que te sorprenderán.
          </p>
          <p>
            Nuestro objetivo es inspirarte a explorar nuevos sabores, valorar las raíces históricas de cada ingrediente y disfrutar del arte de cocinar en comunidad.
          </p>
          <p className={styles.destaque_p}>¡Descubre, cocina y comparte con nosotros!</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <h2 className={styles.titulo_contato}>Contáctanos</h2>
          <p className={styles.sub_contato}>¿Tienes dudas, sugerencias o una receta familiar para compartir? Escríbenos.</p>

          {enviado ? (
            <div className={styles.mensagem_sucesso}>
              <CheckCircle2 size={32} style={{ margin: "0 auto 8px auto", display: "block" }} />
              <strong>¡Mensaje enviado con éxito!</strong>
              <p>Gracias por contactarnos. Te responderemos a la brevedad.</p>
            </div>
          ) : (
            <>
              <div className={styles.campos_de_nome}>
                <div className={styles.campo_grupo}>
                  <label htmlFor="campo-nome">Nombre de pila *</label>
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
                  <label htmlFor="campo-apelido">Apellido</label>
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
                <label htmlFor="campo-email">Email *</label>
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
                <label htmlFor="campo-mensagem">Tu mensaje *</label>
                <textarea
                  className={styles.textarea}
                  rows={6}
                  id="campo-mensagem"
                  placeholder="Ingresa tu pregunta o mensaje..."
                  required
                  value={formData.mensagem}
                  onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                />
              </div>

              <button type="submit" id={styles.botao} style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                <Send size={18} />
                <span>Enviar mensaje</span>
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