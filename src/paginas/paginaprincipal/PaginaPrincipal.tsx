import React, { useState } from "react";
import imagem2 from "../../assets/comidasdaPI.webp";
import styles from "./paginaPrincipal.module.css";
import { Link } from "react-router-dom";
import Categoria from "../../components/categoria/Categoria";
import { data } from "../../lib/data";
import Feedback from "../../components/feedback/Feedback";
import { useScrollReveal } from "../../lib/useScrollReveal";
import { 
  Flame, 
  ArrowRight, 
  Eye, 
  ChefHat, 
  Sparkles, 
  Play, 
  CheckCircle2, 
  UtensilsCrossed, 
  Soup, 
  Sandwich, 
  Beef, 
  Cookie, 
  Blend 
} from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";

export default function PaginaPrincipal() {
  const [selectedCategoria, setSelectedCategoria] = useState<string>("Todas");
  const { t } = useLanguage();

  const heroReveal = useScrollReveal<HTMLElement>();
  const whatToCookReveal = useScrollReveal<HTMLElement>();
  const videoReveal = useScrollReveal<HTMLElement>();
  const receitasReveal = useScrollReveal<HTMLElement>();
  const descReveal = useScrollReveal<HTMLElement>();
  const feedbacksReveal = useScrollReveal<HTMLElement>();

  // Lista de filtros rápidos com ícones gastronômicos fiéis a cada categoria
  const filterOptions = [
    { key: "all", label: t('filter.all'), match: "Todas", icon: UtensilsCrossed },
    { key: "main", label: t('filter.main'), match: "Platos Principales", icon: Soup },
    { key: "breads", label: t('filter.breads'), match: "Panes y Empanadas", icon: Sandwich },
    { key: "meats", label: t('filter.meats'), match: "Carnes", icon: Beef },
    { key: "sweets", label: t('filter.sweets'), match: "Galletas y Dulces", icon: Cookie },
    { key: "sauces", label: t('filter.sauces'), match: "Salsas y Aderezos", icon: Blend },
  ];

  // Receitas filtradas ou as principais para exibição
  const receitasExibidas = selectedCategoria === "Todas"
    ? data.receitas
    : data.receitas.filter(r => r.categoria?.titulo === selectedCategoria);

  return (
    <>
      {/* 1. HERO BANNER NOVO (Estilo do mockup: Explore Culinary / De La Cocina) */}
      <section
        ref={heroReveal.ref}
        className={`${styles.hero_banner_container} ${heroReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.hero_banner}>
          {/* Imagem de fundo cobrindo o card inteiro */}
          <div className={styles.hero_banner_bg_image}>
            <img
              src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=85"
              alt="Gastronomía Argentina De La Cocina"
              loading="eager"
            />
          </div>

          {/* Fade branco da esquerda para a direita para legibilidade do texto */}
          <div className={styles.hero_banner_fade_overlay}></div>

          {/* Conteúdo à esquerda sobre o fade */}
          <div className={styles.hero_banner_content}>
            <span className={styles.hero_tag}>
              <Flame size={14} />
              {t('hero.tag')}
            </span>
            <h1 className={styles.hero_title}>
              {t('hero.title')} <br />
              <span className={styles.hero_title_highlight}>De La Cocina</span>
            </h1>
            <p className={styles.hero_subtitle}>
              {t('hero.subtitle')}
            </p>
            <div className={styles.hero_banner_actions}>
              <Link to="/categorias" className={styles.primary_btn}>
                {t('hero.explore')}
              </Link>
              <Link to="/sobre" className={styles.secondary_btn}>
                <span>{t('hero.about')}</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEÇÃO "¿QUÉ COCINAR HOY?" (What to Cook? Pills + Cards modernos do Mockup) */}
      <section
        ref={whatToCookReveal.ref}
        className={`${styles.what_to_cook_section} ${whatToCookReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <h2 className={styles.section_title_center}>
          {t('filter.title')}
        </h2>

        {/* Filter Pills */}
        <div className={styles.filter_pills} role="tablist">
          {filterOptions.map((opt) => {
            const Icon = opt.icon;
            const isSelected = selectedCategoria === opt.match;
            return (
              <button
                key={opt.key}
                type="button"
                className={`${styles.pill_button} ${isSelected ? styles.pill_active : ''}`}
                onClick={() => setSelectedCategoria(opt.match)}
              >
                <Icon size={15} />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Cards Grid no formato do modelo */}
        <div className={styles.cards_grid}>
          {receitasExibidas.map((receita) => {
            const defaultImg = (receita.imagensURL && receita.imagensURL.length > 0)
              ? receita.imagensURL[0]
              : '/imagens/receitas/locro-criollo.png';

            return (
              <Link to={receita.path} key={receita.id} className={styles.recipe_mock_card}>
                <h3 className={styles.card_header_title}>{receita.nome}</h3>
                
                <div className={styles.card_image_wrapper}>
                  <img src={defaultImg} alt={receita.nome} loading="lazy" />
                  <span className={styles.card_badge_stat}>
                    <Eye size={13} />
                    <span>{receita.porcoes * 45}+</span>
                  </span>
                  <span className={styles.card_badge_category}>
                    {receita.categoria?.titulo || 'Tradicional'}
                  </span>
                </div>

                <div className={styles.card_footer_btn}>
                  <span>{t('recipe.view')}</span>
                  <div className={styles.card_footer_icon}>
                    <ChefHat size={16} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. VÍDEO OFICIAL SPOTLIGHT (Dulce de Leche / Alfajores De La Cocina) */}
      <section
        ref={videoReveal.ref}
        className={`${styles.video_spotlight_section} ${videoReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.video_spotlight_inner}>
          <div className={styles.video_spotlight_info}>
            <span className={styles.video_badge}>
              <Play size={14} fill="currentColor" />
              VÍDEO OFICIAL DEL PROYECTO
            </span>
            <h2>Alfajor Saludable con Dulce Tradicional</h2>
            <p>
              Acompaña la producción gastronómica oficial creada por el equipo <strong>De La Cocina</strong>. Aprende el paso a paso detallado para preparar esta delicia argentina con texturas suaves e ingredientes naturales.
            </p>
            <ul className={styles.video_highlights}>
              <li>
                <CheckCircle2 size={16} color="var(--color-accent)" />
                <span>Masa tierna con harina de avena, arroz y cacao</span>
              </li>
              <li>
                <CheckCircle2 size={16} color="var(--color-accent)" />
                <span>Relleno generoso de dulce de leche</span>
              </li>
              <li>
                <CheckCircle2 size={16} color="var(--color-accent)" />
                <span>Cobertura brillante de chocolate 70%</span>
              </li>
            </ul>
            <div style={{ marginTop: 8 }}>
              <Link to="/receita/alfajor_saludable" className={styles.primary_btn}>
                Ver Receta & Consejos
              </Link>
            </div>
          </div>

          <div className={styles.video_spotlight_frame}>
            <div className={styles.video_frame_container}>
              <iframe
                src="https://www.youtube.com/embed/ldw_YCjtMfo"
                title="De La Cocina - Alfajor Saludable Dulce"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
      {/* 4. CATEGORÍAS DESTACADAS */}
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
          <Feedback 
            comentario={`“Muy buena receta, pero ajusté un poco las especias.”`} 
            usuario={`Luis Martinez`}
            foto={`/imagens/luismartinez.svg`} 
          />
          <Feedback 
            comentario={`“Fácil de seguir y el resultado fue delicioso. ¡Gracias!”`} 
            usuario={`Ana Gutiérrez`}
            foto={`/imagens/anagutierrez.svg`} 
          />
          <Feedback 
            comentario={`“Perfecta para sorprender a los invitados. ¡Me encantó!”`} 
            usuario={`Sofia Ramirez`}
            foto={`/imagens/sofiaramirez.svg`} 
          />
        </div>
      </section>
    </>
  );
}