import { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { data } from '../../lib/data';
import { formatarIngrediente, formatarTempo, safeImageUrl } from '../../lib/utils';
import { deleteReceita } from '../../lib/api';
import styles from './receita.module.css';
import Carrossel from '../../components/carrossel/Carrossel';
import YouTubeIframe from '../../components/YoutubeIframe/YoutubeIframe';
import { Receitas as ReceitaType } from '../../lib/types';
import { useScrollReveal } from '../../lib/useScrollReveal';
import { Edit3, Trash2, Clock, Users, ChefHat, Sparkles, RefreshCw, Play, CheckCircle2, Utensils } from 'lucide-react';

export default function Receita() {
  const navigate = useNavigate();
  const location = useLocation();
  const [receita, setReceita] = useState<ReceitaType | undefined>(undefined);
  const [ingredientesChecados, setIngredientesChecados] = useState<Record<number, boolean>>({});
  const [passosChecados, setPassosChecados] = useState<Record<number, boolean>>({});

  const headerReveal = useScrollReveal<HTMLDivElement>();
  const visaoReveal = useScrollReveal<HTMLElement>();
  const videoReveal = useScrollReveal<HTMLElement>();
  const infoReveal = useScrollReveal<HTMLElement>();
  const ingredientesReveal = useScrollReveal<HTMLElement>();
  const instrucoesReveal = useScrollReveal<HTMLElement>();

  useEffect(() => {
    const path = location.pathname;
    let receitasData: ReceitaType[] = [];

    try {
      const stored = localStorage.getItem('data');
      if (stored) {
        receitasData = JSON.parse(stored).receitas || data.receitas;
      } else {
        receitasData = data.receitas;
      }
    } catch {
      receitasData = data.receitas;
    }

    const receitaEncontrada = receitasData.find((r) => r.path === path);
    setReceita(receitaEncontrada);
    setIngredientesChecados({});
    setPassosChecados({});
  }, [location.pathname]);

  if (!receita) {
    return (
      <section className={styles.not_found_section}>
        <h1>Receta no encontrada</h1>
        <p>La receta que buscas no existe o ha sido eliminada.</p>
        <Link to="/categorias" className={styles.back_link}>
          ← Volver al catálogo de recetas
        </Link>
      </section>
    );
  }

  const handleDelete = async () => {
    const response = window.confirm(`¿Estás seguro de que deseas eliminar la receta "${receita.nome}"?`);
    if (response) {
      try {
        await deleteReceita(receita.id);
        const stored = localStorage.getItem('data');
        const dados = stored ? JSON.parse(stored) : { ...data };
        dados.receitas = (dados.receitas || []).filter((r: ReceitaType) => r.path !== receita.path);
        localStorage.setItem('data', JSON.stringify(dados));
        navigate(receita.categoria?.path || '/categorias');
      } catch (err) {
        console.error("Error al eliminar la receta:", err);
      }
    }
  };

  const toggleIngrediente = (index: number) => {
    setIngredientesChecados((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const togglePasso = (index: number) => {
    setPassosChecados((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const totalPassos = receita.passos?.length || 0;
  const passosFeitos = Object.values(passosChecados).filter(Boolean).length;
  const progresso = totalPassos > 0 ? Math.round((passosFeitos / totalPassos) * 100) : 0;

  return (
    <div className={styles.receita_page}>
      <section
        ref={headerReveal.ref}
        className={`${styles.top_container} ${headerReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div>
          <span className={styles.categoria_breadcrumb}>
            <Link to="/categorias">Categorías</Link> /{' '}
            <Link to={receita.categoria?.path || '#'}>{receita.categoria?.titulo}</Link>
          </span>
          <h1>{receita.nome}</h1>
        </div>
        <div className={styles.action_buttons}>
          <Link to={`/editar-receita/${receita.id}`} aria-label="Editar Receta" className={styles.action_btn}>
            <Edit3 size={16} />
            <span>Editar</span>
          </Link>
          <button onClick={handleDelete} aria-label="Eliminar Receta" className={`${styles.action_btn} ${styles.btn_delete}`}>
            <Trash2 size={16} />
            <span>Eliminar</span>
          </button>
        </div>
      </section>

      <section className={styles.image_container}>
        <Carrossel imagens={receita.imagensURL || []} />
      </section>

      <section
        ref={infoReveal.ref}
        className={`${styles.info_container} ${infoReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.info_main_container}>
          <div className={styles.info_col}>
            <Clock size={28} strokeWidth={1.75} />
            <h3>Tiempo de Preparación</h3>
            <span>{formatarTempo(receita.tempoDePreparacao)}</span>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.info_col}>
            <Users size={28} strokeWidth={1.75} />
            <h3>Raciones</h3>
            <span>{receita.porcoes} {receita.porcoes === 1 ? 'persona' : 'porciones'}</span>
          </div>
          <div className={styles.divider}></div>
          <div className={styles.info_col}>
            <Utensils size={28} strokeWidth={1.75} />
            <h3>Ingredientes</h3>
            <span>{receita.ingredientes?.length || 0} items</span>
          </div>
        </div>
      </section>

      <section
        ref={visaoReveal.ref}
        className={`${styles.visao_geral_container} ${visaoReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.section_title_with_icon}>
          <ChefHat size={26} color="var(--color-accent)" />
          <h2>Visión General e Historia</h2>
        </div>
        <p>{receita.visaoGeral}</p>
      </section>

      {receita.videoId && (
        <section
          ref={videoReveal.ref}
          className={`${styles.iframe_container} ${videoReveal.isRevealed ? styles.revealed : styles.hidden}`}
        >
          <div className={styles.section_title_with_icon}>
            <Play size={24} color="var(--color-accent)" />
            <h2>Mira el vídeo de la preparación</h2>
          </div>
          <div className={styles.iframe}>
            <YouTubeIframe videoId={receita.videoId} nomeReceita={receita.nome} />
          </div>
        </section>
      )}

      {receita.conselhos && receita.conselhos.length > 0 && (
        <section className={styles.conselhos_container}>
          <div className={styles.section_title_with_icon}>
            <Sparkles size={22} color="var(--color-accent)" />
            <h2>Consejos del Chef</h2>
          </div>
          <ul>
            {receita.conselhos.map((conselho, idx) => (
              <li key={idx}>
                <span>{conselho}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        ref={ingredientesReveal.ref}
        className={`${styles.ingredientes_container} ${ingredientesReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.section_title_row}>
          <div className={styles.section_title_with_icon}>
            <Utensils size={24} color="var(--color-accent)" />
            <h2>Ingredientes</h2>
          </div>
          <span className={styles.interactive_hint}>Haz clic para tachar los que ya tienes listos</span>
        </div>
        <div className={styles.ingrediente_list_container}>
          {receita.ingredientes.map((item, idx) => {
            const isChecked = !!ingredientesChecados[idx];
            return (
              <div
                key={idx}
                className={`${styles.ingrediente_container} ${isChecked ? styles.ingrediente_checked : ''}`}
                onClick={() => toggleIngrediente(idx)}
              >
                <div className={`${styles.custom_checkbox} ${isChecked ? styles.checkbox_active : ''}`}>
                  {isChecked && '✓'}
                </div>
                <span className={styles.ingrediente_text}>{formatarIngrediente(item)}</span>
                {item.ingrediente?.imagemURL && (
                  <img src={safeImageUrl(item.ingrediente.imagemURL, '/imagens/ingredientes/cebolla.webp')} alt={item.ingrediente.nome} className={styles.ingrediente_thumb} />
                )}
              </div>
            );
          })}
        </div>
      </section>

      {receita.substituicoes && receita.substituicoes.length > 0 && (
        <section className={styles.substituicoes_container}>
          <div className={styles.section_title_with_icon}>
            <RefreshCw size={22} color="var(--color-accent)" />
            <h2>Sustituciones Posibles</h2>
          </div>
          <ul>
            {receita.substituicoes.map((sub, idx) => (
              <li key={idx}>
                <span>{sub}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section
        ref={instrucoesReveal.ref}
        className={`${styles.instrucoes_container} ${instrucoesReveal.isRevealed ? styles.revealed : styles.hidden}`}
      >
        <div className={styles.section_title_row}>
          <div className={styles.section_title_with_icon}>
            <CheckCircle2 size={24} color="var(--color-accent)" />
            <h2>Instrucciones Paso a Paso</h2>
          </div>
          <span className={styles.interactive_hint}>
            Progreso: {progresso}% ({passosFeitos}/{totalPassos} completados)
          </span>
        </div>

        {totalPassos > 0 && (
          <div className={styles.progress_track}>
            <div className={styles.progress_fill} style={{ width: `${progresso}%` }}></div>
          </div>
        )}

        <div className={styles.instrucoes_list}>
          {receita.passos.map((passo, i) => {
            const isChecked = !!passosChecados[i];
            return (
              <div
                key={i}
                className={`${styles.instrucao_container} ${isChecked ? styles.instrucao_checked : ''}`}
                onClick={() => togglePasso(i)}
              >
                <div className={`${styles.step_number} ${isChecked ? styles.step_number_done : ''}`}>
                  <span>{isChecked ? '✓' : i + 1}</span>
                </div>
                <div className={styles.step_content}>
                  <p>{passo}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}