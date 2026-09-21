import React from "react";
import imagem from "../../assets/mesadecomidasPG.png";
import imagem2 from "../../assets/comidasdaPI.png";
import styles from "./paginaPrincipal.module.css";
import { Link } from "react-router-dom";
import Categoria from "../../components/categoriaPaginaPrincipal/Categoria";
import { data } from "../../lib/data";
import Feedback from "../../components/feedback/Feedback";
import { useScrollReveal } from "../../lib/useScrollReveal";

export default function PaginaPrincipal() {
  const introReveal = useScrollReveal<HTMLElement>();
  const imageReveal = useScrollReveal<HTMLElement>();
  const receitasReveal = useScrollReveal<HTMLElement>();
  const descReveal = useScrollReveal<HTMLElement>();
  const feedbacksReveal = useScrollReveal<HTMLElement>();

  return (
    <>
      <section
        ref={introReveal.ref}
        className={`${styles.intro_container} ${introReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <span className={styles.intro_tag}>GASTRONOMÍA TRADICIONAL</span>
        <h1>De La Cocina</h1>
        <p>
          Descubre el rincón donde la pasión por la cocina argentina cobra vida: recetas fáciles, auténticas y llenas de sabor para transformar cada plato en una celebración.
        </p>
        <div className={styles.intro_actions}>
          <Link to="/sobre" className={styles.primary_button}>
            Sobre Nosotros
          </Link>
          <Link to="/categorias" className={styles.secondary_button}>
            Explorar Recetas →
          </Link>
        </div>
      </section>

      <section
        ref={imageReveal.ref}
        className={`${styles.image_container} ${imageReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.hero_image_wrapper}>
          <img src={imagem} alt="Mesa de comidas argentinas" />
        </div>
      </section>

      <section
        ref={receitasReveal.ref}
        className={`${styles.receitas_container} ${receitasReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.receitas_container_header}>
          <div>
            <h2>Categorías Destacadas</h2>
            <span className={styles.section_sub}>Los sabores más elegidos de nuestra tradición</span>
          </div>
          <Link id={styles.botao_ver_mais} to="/categorias">
            Ver todas las categorías
          </Link>
        </div>
        <div className={styles.categorias_container}>
          <Link to={data.categorias[4].path} className={styles.categoria_card_link}>
            <Categoria categoria={data.categorias[4]} imagem="/imagens/paginaprincipal/alfajor.png" />
          </Link>
          <Link to={data.categorias[5].path} className={styles.categoria_card_link}>
            <Categoria categoria={data.categorias[5]} imagem="/imagens/paginaprincipal/pastel.png" />
          </Link>
          <Link to={data.categorias[6].path} className={styles.categoria_card_link}>
            <Categoria categoria={data.categorias[6]} imagem="/imagens/paginaprincipal/pratos_principais.png" />
          </Link>
        </div>
      </section>

      <section
        ref={descReveal.ref}
        className={`${styles.descricao_container} ${descReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.texts_container}>
          <div className={styles.description_text_container}>
            <span className={styles.badge_num}>01</span>
            <h3>Disfruta la cocina argentina</h3>
            <p>Descubre los sabores únicos de Argentina con nuestras recetas tradicionales y modernas. Desde el clásico asado hasta las deliciosas empanadas, explora lo mejor de nuestra gastronomía.</p>
          </div>
          <div className={styles.description_text_container}>
            <span className={styles.badge_num}>02</span>
            <h3>Dulzura argentina: Postres que conquistan</h3>
            <p>¿Te apasionan los postres? Aprende a preparar alfajores, flanes y otros dulces típicos que reflejan nuestra rica historia culinaria.</p>
          </div>
          <div className={styles.description_text_container}>
            <span className={styles.badge_num}>03</span>
            <h3>Sabores regionales que cuentan historias</h3>
            <p>Sumérgete en la cocina regional y conoce los secretos detrás de platos como el locro, las humitas y los tamales, herencia de nuestras raíces indígenas y criollas.</p>
          </div>
        </div>
        <div className={styles.descricao_imagem_container}>
          <img src={imagem2} alt="Platos criollos argentinos" />
        </div>
      </section>

      <section
        ref={feedbacksReveal.ref}
        className={`${styles.feedbacks_container} ${feedbacksReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.feedbacks_header}>
          <h2>Experiencias en la Cocina</h2>
          <span className={styles.section_sub}>Comentarios de quienes ya cocinaron con nosotros</span>
        </div>
        <div className={styles.feedbacks_listing}>
          <Feedback comentario={`“Muy buena receta, pero ajusté un poco las especias.”`} usuario={`Luis Martinez`} />
          <Feedback comentario={`“Fácil de seguir y el resultado fue delicioso. ¡Gracias!”`} usuario={`Ana Gutiérrez`} />
          <Feedback comentario={`“Perfecta para sorprender a los invitados. ¡Me encantó!”`} usuario={`Sofia Ramirez`} />
        </div>
      </section>
    </>
  );
}